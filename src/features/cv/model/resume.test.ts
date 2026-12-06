import { expect, test } from "vitest";
import { templateIds, templatePreferencesSchema } from "./design";
import { createCvId, createResume, resumeSchema } from "./resume";

const metadata = {
  schemaVersion: 1,
  id: "cv-sintetis",
  createdAt: "2026-12-01T00:00:00Z",
  updatedAt: "2026-12-03T00:00:00Z",
};

test("draf kosong mendapat metadata yang valid dan nilai default independen", () => {
  const first = createResume();
  const second = createResume();

  expect(first.schemaVersion).toBe(1);
  expect(first.id).not.toBe(second.id);
  expect(first.createdAt).toBe(first.updatedAt);
  expect(first).toMatchObject({
    title: "",
    personal: {},
    experience: [],
    education: [],
    organizations: [],
    skills: [],
    projects: [],
    certifications: [],
    design: { templateId: "ats-classic", paperSize: "A4", preferences: {} },
  });
  expect(first.personal).not.toBe(second.personal);
  expect(first.experience).not.toBe(second.experience);
  expect(first.design.preferences).not.toBe(second.design.preferences);
});

test("draf parsial menerima data CV yang belum lengkap tanpa mewajibkan nama", () => {
  const draft = resumeSchema.parse({
    ...metadata,
    personal: { email: "", phone: " ", portfolioUrl: "" },
    experience: [{ id: "kerja-uji" }],
    education: [{ id: "pendidikan-uji" }],
    organizations: [{ id: "organisasi-uji" }],
    skills: [{ id: "skill-uji" }],
    projects: [{ id: "project-uji" }],
    certifications: [{ id: "sertifikat-uji" }],
  });

  expect(draft.personal.fullName).toBeUndefined();
  expect(draft.personal.phone).toBe("");
  expect(draft.experience[0]).toEqual({
    id: "kerja-uji",
    current: false,
    achievements: [],
  });
  expect(draft.projects[0].technologies).toEqual([]);
  expect(draft.organizations[0].achievements).toEqual([]);
});

test("enam bagian berulang menerima isi sintetis, termasuk tautan dan kontak", () => {
  const input = {
    ...metadata,
    personal: {
      fullName: "Ayu Fiktif",
      email: "ayu@example.com",
      phone: "+62 (21) 555-0100 ext. 23",
      portfolioUrl: "https://example.com/portofolio",
    },
    experience: [
      {
        id: "kerja-uji",
        company: "Perusahaan Uji",
        startDate: "2025-02",
        current: true,
        achievements: ["Contoh hasil kerja"],
      },
    ],
    education: [
      { id: "pendidikan-uji", institution: "Kampus Uji", gpa: "3,75 / 4,00" },
    ],
    organizations: [
      {
        id: "organisasi-uji",
        name: "Organisasi Uji",
        responsibilities: "Contoh tanggung jawab",
      },
    ],
    skills: [
      { id: "skill-uji", name: "Bahasa Indonesia", category: "languages" },
    ],
    projects: [
      {
        id: "project-uji",
        name: "Proyek Uji",
        technologies: ["HTML"],
        repositoryUrl: "https://example.com/repositori",
      },
    ],
    certifications: [
      {
        id: "sertifikat-uji",
        name: "Sertifikat Uji",
        issueDate: "2025-02",
        credentialUrl: "https://example.com/sertifikat",
      },
    ],
    photoRef: "foto-lokal-uji",
  };

  expect(resumeSchema.parse(input)).toMatchObject(input);
});

test("tanggal mempertahankan ketelitian isian saat draf dimuat ulang", () => {
  const dates = {
    experience: [{ id: "kerja-uji", startDate: "2020", endDate: "2021-12" }],
    education: [{ id: "studi-uji", startDate: "2016-01", endDate: "2020" }],
    organizations: [{ id: "organisasi-uji", startDate: "2018", endDate: "" }],
    certifications: [
      { id: "sertifikat-uji", issueDate: "2022-06", expirationDate: "2025" },
      {
        id: "sertifikat-tanggal-lengkap",
        issueDate: "2024-02-29",
        expirationDate: "2026-08-03",
      },
    ],
  };
  const draft = resumeSchema.parse({ ...metadata, ...dates });
  const loaded = resumeSchema.parse(JSON.parse(JSON.stringify(draft)));
  expect(loaded).toMatchObject(dates);
});

test("tanggal lengkap pengalaman menjaga ketelitian dan menolak hari yang tidak valid", () => {
  const experience = [
    { id: "magang-uji", startDate: "2024-02-29", endDate: "2024-04-30" },
  ];
  const draft = resumeSchema.parse({ ...metadata, experience });
  expect(resumeSchema.parse(JSON.parse(JSON.stringify(draft)))).toMatchObject({
    experience,
  });

  for (const startDate of ["2025-02-29", "2024-04-31", "0000-01-01"]) {
    expect(
      resumeSchema.safeParse({
        ...metadata,
        experience: [{ ...experience[0], startDate }],
      }).success,
    ).toBe(false);
  }
});

test.each(["0000", "0000-01", "025", "05", "2025-", "2025-2", "2025-00"])(
  "menolak tanggal di luar format tahun atau tahun-bulan (%s)",
  (issueDate) => {
    const result = resumeSchema.safeParse({
      ...metadata,
      certifications: [{ id: "sertifikat-uji", issueDate }],
    });
    expect(result.error?.issues[0].path).toEqual([
      "certifications",
      0,
      "issueDate",
    ]);
  },
);

test("ID yang dibangkitkan tetap sama saat draf dimuat dan urutannya berubah", () => {
  const first = createCvId();
  const second = createCvId();
  expect(first).not.toBe(second);
  const draft = resumeSchema.parse({
    ...metadata,
    skills: [
      { id: first, name: "Keterampilan A" },
      { id: second, name: "Keterampilan B" },
    ],
  });
  const loaded = resumeSchema.parse(JSON.parse(JSON.stringify(draft)));
  expect(loaded.skills).toEqual(draft.skills);

  const reordered = resumeSchema.parse({
    ...loaded,
    skills: [...loaded.skills].reverse(),
  });
  expect(reordered.skills.map((skill) => skill.id)).toEqual([second, first]);
  expect(reordered.id).toBe(metadata.id);
});

test("ID ganda dalam satu koleksi atau antar koleksi ditolak", () => {
  const id = "id-duplikat";
  expect(
    resumeSchema.safeParse({ ...metadata, skills: [{ id }, { id }] }).success,
  ).toBe(false);
  const acrossCollections = resumeSchema.safeParse({
    ...metadata,
    skills: [{ id }],
    projects: [{ id }],
  });
  expect(acrossCollections.error?.issues[0].path).toEqual([
    "projects",
    0,
    "id",
  ]);
});

test.each([
  ["metadata hilang", { id: undefined }],
  ["timestamp rusak", { updatedAt: "besok" }],
  ["versi masa depan", { schemaVersion: 2 }],
  ["koleksi rusak", { projects: { id: "project-uji" } }],
  ["entri tanpa ID", { organizations: [{ name: "Organisasi Uji" }] }],
  ["ID kosong", { experience: [{ id: " " }] }],
  ["opsi boolean rusak", { experience: [{ id: "kerja-uji", current: "ya" }] }],
  [
    "kategori skill tidak dikenal",
    { skills: [{ id: "skill-uji", category: "lain" }] },
  ],
  ["kolom di luar skema", { personal: { fieldLain: "nilai" } }],
  ["foto tanpa referensi", { photoRef: { id: "foto-uji" } }],
  ["alamat email rusak", { personal: { email: "alamat" } }],
  ["nomor telepon rusak", { personal: { phone: "nomor 123" } }],
  [
    "bulan di luar rentang",
    { education: [{ id: "pendidikan-uji", startDate: "2025-13" }] },
  ],
  [
    "hari di luar rentang bulan",
    { certifications: [{ id: "sertifikat-uji", issueDate: "2025-02-29" }] },
  ],
  [
    "tautan tidak aman",
    { projects: [{ id: "project-uji", url: "javascript:void(0)" }] },
  ],
  ["tautan relatif", { personal: { githubUrl: "/profil" } }],
  [
    "tautan dengan kredensial",
    { personal: { linkedinUrl: "https://user:pass@example.com" } },
  ],
])("menolak data rusak: %s", (_label, input) => {
  expect(resumeSchema.safeParse({ ...metadata, ...input }).success).toBe(false);
});

test("pergantian template mempertahankan preferensi lama dan isi CV", () => {
  const draft = resumeSchema.parse({
    ...metadata,
    personal: { fullName: "Ayu Fiktif" },
    design: {
      templateId: "executive",
      preferences: {
        executive: {
          accentColor: "#174D37",
          sectionOrder: ["education", "experience"],
        },
        studio: { fontSize: 12, photoVisible: true },
      },
    },
  });
  const switched = resumeSchema.parse({
    ...draft,
    design: { ...draft.design, templateId: "studio" },
  });
  expect(switched.personal).toEqual(draft.personal);
  expect(switched.design.preferences).toEqual(draft.design.preferences);

  for (const templateId of templateIds) {
    expect(
      resumeSchema.safeParse({ ...metadata, design: { templateId } }).success,
    ).toBe(true);
  }
});

test("menolak template, bagian dan pilihan desain yang tidak dikenal", () => {
  expect(templatePreferencesSchema.parse({})).toEqual({
    fontSize: 11,
    margins: 16,
    lineSpacing: 1.35,
  });

  for (const design of [
    { templateId: "asing" },
    { preferences: { asing: {} } },
    { preferences: { studio: { sectionOrder: ["skills", "skills"] } } },
    { preferences: { studio: { hiddenSections: ["asing"] } } },
    { preferences: { studio: { fontSize: 15 } } },
    { preferences: { studio: { margins: 24 } } },
    { preferences: { studio: { lineSpacing: 2 } } },
    { preferences: { studio: { pdfVersion: "asing" } } },
    { preferences: { studio: { accentColor: "#FFFF" } } },
  ]) {
    expect(resumeSchema.safeParse({ ...metadata, design }).success).toBe(false);
  }
});
