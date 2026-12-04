import { expect, expectTypeOf, test } from "vitest";
import { templateIds } from "../model/design";
import { collections, resumeSchema } from "../model/resume";
import { resumeReducer, type ResumeAction } from "./resume-reducer";

const updatedAt = "2026-12-03T09:00:00Z";
const id = "entri-baru";

function exampleResume() {
  return resumeSchema.parse({
    schemaVersion: 1,
    id: "cv-uji",
    createdAt: "2026-12-01T09:00:00Z",
    updatedAt: "2026-12-02T09:00:00Z",
    personal: { fullName: "Nama Uji", summary: "Ringkasan awal" },
    experience: [{ id: "kerja-uji", startDate: "2024" }],
    education: [{ id: "pendidikan-uji", startDate: "2020-02" }],
    organizations: [{ id: "organisasi-uji" }],
    projects: [{ id: "proyek-uji" }],
    certifications: [{ id: "sertifikasi-uji" }],
    skills: [{ id: "keahlian-uji" }],
    photoRef: "foto-uji",
    design: {
      templateId: "studio",
      preferences: {
        studio: { accentColor: "#225544", fontSize: 12, photoVisible: true },
      },
    },
  });
}

const entryUpdates = [
  {
    collection: "experience",
    fields: { startDate: "2024", achievements: ["Contoh"] },
  },
  {
    collection: "education",
    fields: { institution: "Kampus Uji", endDate: "2024-06" },
  },
  { collection: "organizations", fields: { position: "Koordinator" } },
  { collection: "skills", fields: { name: "Presentasi", category: "soft" } },
  { collection: "projects", fields: { technologies: ["HTML"] } },
  { collection: "certifications", fields: { expirationDate: "2028" } },
] satisfies Omit<
  Extract<ResumeAction, { type: "updateEntry" }>,
  "type" | "id" | "updatedAt"
>[];

test.each(entryUpdates)(
  "tambah, ubah, urutkan dan hapus entri $collection",
  (change) => {
    const original = exampleResume();
    const { collection } = change;
    const added = resumeReducer(original, {
      type: "addEntry",
      collection,
      entry: { id },
      updatedAt,
    });
    const edited = resumeReducer(added, {
      type: "updateEntry",
      ...change,
      id,
      updatedAt,
    });
    expect(edited[collection][1]).toMatchObject({ ...change.fields, id });
    expect(added[collection][1]).not.toMatchObject(change.fields);
    expect(edited[collection][0]).toBe(original[collection][0]);

    const moved = resumeReducer(edited, {
      type: "moveEntry",
      collection,
      id,
      toIndex: 0,
      updatedAt,
    });
    expect(moved[collection].map((item) => item.id)).toEqual([
      id,
      original[collection][0].id,
    ]);
    const restored = resumeReducer(moved, {
      type: "moveEntry",
      collection,
      id,
      toIndex: 1,
      updatedAt,
    });
    expect(restored).toEqual(edited);

    const removed = resumeReducer(moved, {
      type: "removeEntry",
      collection,
      id,
      updatedAt,
    });
    expect(removed).toEqual({ ...original, updatedAt });
    expect(resumeSchema.parse(moved)).toEqual(moved);
    for (const other of collections.filter((key) => key !== collection)) {
      expect(edited[other]).toBe(original[other]);
    }
    expect(original).toEqual(exampleResume());
  },
);

test("perubahan judul, kontak dan ringkasan mempertahankan metadata dan bagian lain", () => {
  const original = exampleResume();
  const titled = resumeReducer(original, {
    type: "setTitle",
    title: "CV Uji",
    updatedAt,
  });
  const edited = resumeReducer(titled, {
    type: "updatePersonal",
    fields: { summary: "", email: " uji@example.com " },
    updatedAt,
  });
  expect(edited).toEqual({
    ...original,
    updatedAt,
    title: "CV Uji",
    personal: { fullName: "Nama Uji", summary: "", email: "uji@example.com" },
  });
  expect(titled.personal).toBe(original.personal);
  expect(original).toEqual(exampleResume());
});

test("urutan dan visibilitas bagian mengikuti template aktif saat berpindah dan kembali", () => {
  const original = exampleResume();
  const ordered = resumeReducer(original, {
    type: "setSectionOrder",
    order: ["education", "experience"],
    updatedAt,
  });
  const hidden = resumeReducer(ordered, {
    type: "setSectionVisibility",
    section: "summary",
    visible: false,
    updatedAt,
  });
  expect(hidden.design.preferences.studio).toEqual({
    ...original.design.preferences.studio,
    sectionOrder: ["education", "experience"],
    hiddenSections: ["summary"],
  });
  for (const templateId of templateIds) {
    const selected = resumeReducer(hidden, {
      type: "selectTemplate",
      templateId,
      updatedAt,
    });
    expect(selected.design.templateId).toBe(templateId);
    expect(selected).toEqual({
      ...hidden,
      design: { ...hidden.design, templateId },
    });
  }
  const classic = resumeReducer(hidden, {
    type: "selectTemplate",
    templateId: "ats-classic",
    updatedAt,
  });
  const hiddenInClassic = resumeReducer(classic, {
    type: "setSectionVisibility",
    section: "skills",
    visible: false,
    updatedAt,
  });
  const back = resumeReducer(hiddenInClassic, {
    type: "selectTemplate",
    templateId: "studio",
    updatedAt,
  });
  const visible = resumeReducer(back, {
    type: "setSectionVisibility",
    section: "summary",
    visible: true,
    updatedAt,
  });
  expect(back.design.preferences.studio).toEqual(
    hidden.design.preferences.studio,
  );
  expect(visible.design.preferences.studio?.hiddenSections).toEqual([]);
  expect(visible.design.preferences["ats-classic"]?.hiddenSections).toEqual([
    "skills",
  ]);
  expect(visible.personal).toBe(original.personal);
  expect(visible.education).toBe(original.education);
  expect(original).toEqual(exampleResume());
});

test("aksi berulang dan target yang sudah hilang mempertahankan state serta waktu perubahan", () => {
  const original = exampleResume();
  const actions: ResumeAction[] = [
    { type: "selectTemplate", templateId: "studio", updatedAt },
    {
      type: "setSectionVisibility",
      section: "skills",
      visible: true,
      updatedAt,
    },
    { type: "removeEntry", collection: "education", id: "hilang", updatedAt },
    {
      type: "updateEntry",
      collection: "education",
      id: "hilang",
      fields: { degree: "S1" },
      updatedAt,
    },
    {
      type: "moveEntry",
      collection: "education",
      id: "hilang",
      toIndex: 0,
      updatedAt,
    },
  ];
  for (const action of actions)
    expect(resumeReducer(original, action)).toBe(original);
  for (const toIndex of [-1, 0, 1, 0.5]) {
    expect(
      resumeReducer(original, {
        type: "moveEntry",
        collection: "education",
        id: "pendidikan-uji",
        toIndex,
        updatedAt,
      }),
    ).toBe(original);
  }
});

test("aksi yang melanggar skema gagal sebelum mengubah draf", () => {
  const original = exampleResume();
  const actions: ResumeAction[] = [
    {
      type: "addEntry",
      collection: "experience",
      entry: { id: "kerja-uji" },
      updatedAt,
    },
    {
      type: "addEntry",
      collection: "education",
      entry: { id: "kerja-uji" },
      updatedAt,
    },
    {
      type: "addEntry",
      collection: "experience",
      entry: { id, startDate: "2024-13" },
      updatedAt,
    },
    {
      type: "updateEntry",
      collection: "projects",
      id: "proyek-uji",
      fields: { url: "/relatif" },
      updatedAt,
    },
    { type: "updatePersonal", fields: { email: "rusak" }, updatedAt },
    { type: "setSectionOrder", order: ["education", "education"], updatedAt },
    { type: "setTitle", title: "Judul baru", updatedAt: "besok" },
  ];
  for (const action of actions)
    expect(() => resumeReducer(original, action)).toThrow();
  expect(original).toEqual(exampleResume());
});

test("tipe aksi membatasi kolom sesuai koleksi dan melindungi ID saat penyuntingan", () => {
  type SkillEdit = Extract<
    ResumeAction,
    { type: "updateEntry"; collection: "skills" }
  >;
  expectTypeOf<SkillEdit["fields"]>().not.toHaveProperty("company");
  expectTypeOf<SkillEdit["fields"]["id"]>().toEqualTypeOf<undefined>();
});

test("pengaturan Classic tidak mengganti template aktif atau preferensi template lain", () => {
  const original = exampleResume();
  const reordered = resumeReducer(original, {
    type: "setSectionOrder",
    forTemplate: "ats-classic",
    order: ["experience", "education"],
    updatedAt,
  });
  const hidden = resumeReducer(reordered, {
    type: "setSectionVisibility",
    forTemplate: "ats-classic",
    section: "personal",
    visible: false,
    updatedAt,
  });
  expect(hidden.design.templateId).toBe("studio");
  expect(hidden.design.preferences.studio).toBe(
    original.design.preferences.studio,
  );
  expect(hidden.design.preferences["ats-classic"]).toMatchObject({
    sectionOrder: ["experience", "education"],
    hiddenSections: ["personal"],
  });
  expect(hidden.personal).toBe(original.personal);
});

test("perubahan gaya dokumen mempertahankan konten, urutan, dan preferensi template lain", () => {
  const original = exampleResume();
  const ordered = resumeReducer(original, {
    type: "setSectionOrder",
    forTemplate: "horizon",
    order: ["summary", "education"],
    updatedAt,
  });
  const styled = resumeReducer(ordered, {
    type: "updateDocumentStyle",
    forTemplate: "horizon",
    style: {
      accentColor: "#556677",
      fontSize: 12,
      margins: 20,
      lineSpacing: 1.5,
    },
    updatedAt,
  });

  expect(styled.design.templateId).toBe("studio");
  expect(styled.personal).toBe(original.personal);
  expect(styled.design.preferences.studio).toBe(
    original.design.preferences.studio,
  );
  expect(styled.design.preferences.horizon).toEqual({
    sectionOrder: ["summary", "education"],
    accentColor: "#556677",
    fontSize: 12,
    margins: 20,
    lineSpacing: 1.5,
  });
});
