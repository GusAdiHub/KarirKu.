import { resolve } from "node:path";
import { renderToBuffer } from "@react-pdf/renderer";
import { expect, test } from "vitest";
import { resumeSchema } from "../model/resume";
import { resolveDocumentFont } from "./document-fonts";
import { createTemplateDocument } from "./template-document";

const font = resolve("public", "." + resolveDocumentFont("ats-classic").path);

test("Classic merender PDF A4 multihalaman dengan teks dan anotasi tautan", async () => {
  const resume = resumeSchema.parse({
    schemaVersion: 1,
    id: "classic-uji",
    createdAt: "2026-01-01T00:00:00Z",
    updatedAt: "2026-01-01T00:00:00Z",
    personal: {
      fullName: "Ayu Fiktif",
      portfolioUrl: "https://example.com/portofolio",
    },
    experience: Array.from({ length: 24 }, (_, i) => ({
      id: `entri-${i}`,
      title: `Peran sintetis ${i}`,
      startDate: "2020",
      description: "Résumé sintetis untuk pemeriksaan keluaran PDF. ".repeat(6),
    })),
  });
  const pdf = (
    await renderToBuffer(createTemplateDocument(resume, "ats-classic", font))
  ).toString("latin1");
  expect(pdf).toMatch(/^%PDF-/);
  expect(pdf).toMatch(/\/Count (?:[2-9]|\d{2,})\b/);
  expect(pdf).toMatch(/\/MediaBox \[0 0 595\.\d+ 841\.\d+\]/);
  expect(pdf).toContain("/FontFile2");
  expect(pdf).toContain("https://example.com/portofolio");
});

test("Classic dapat merender draf kosong dan mengikuti visibilitas bagian", async () => {
  const draft = {
    schemaVersion: 1,
    id: "classic-kosong",
    createdAt: "2026-01-01T00:00:00Z",
    updatedAt: "2026-01-01T00:00:00Z",
  };
  const empty = await renderToBuffer(
    createTemplateDocument(resumeSchema.parse(draft), "ats-classic", font),
  );
  expect(empty.toString("latin1")).toMatch(/\/Count 1\b/);

  const hidden = resumeSchema.parse({
    ...draft,
    personal: { portfolioUrl: "https://example.com/disembunyikan" },
    projects: [
      { id: "proyek-uji", repositoryUrl: "https://example.com/ditampilkan" },
    ],
    design: {
      preferences: { "ats-classic": { hiddenSections: ["personal"] } },
    },
  });
  const pdf = (
    await renderToBuffer(createTemplateDocument(hidden, "ats-classic", font))
  ).toString("latin1");
  expect(pdf).toContain("https://example.com/ditampilkan");
  expect(pdf).not.toContain("https://example.com/disembunyikan");
});

test("pengurutan dan visibilitas bagian tercermin di Classic tanpa menghapus isi draf", async () => {
  const portfolio = "https://example.com/portofolio-uji";
  const project = "https://example.com/proyek-uji";
  const draft = resumeSchema.parse({
    schemaVersion: 1,
    id: "classic-bagian",
    createdAt: "2026-01-01T00:00:00Z",
    updatedAt: "2026-01-01T00:00:00Z",
    personal: { portfolioUrl: portfolio },
    projects: [{ id: "proyek-uji", url: project }],
    design: {
      preferences: {
        "ats-classic": { sectionOrder: ["projects", "personal"] },
      },
    },
  });

  const ordered = (
    await renderToBuffer(createTemplateDocument(draft, "ats-classic", font))
  ).toString("latin1");
  expect(ordered).toContain(project);
  expect(ordered).toContain(portfolio);
  expect(ordered.indexOf(project)).toBeLessThan(ordered.indexOf(portfolio));

  const classic = draft.design.preferences["ats-classic"]!;
  const hidden = {
    ...draft,
    design: {
      ...draft.design,
      preferences: {
        "ats-classic": { ...classic, hiddenSections: ["personal"] as const },
      },
    },
  };
  const pdf = (
    await renderToBuffer(
      createTemplateDocument(resumeSchema.parse(hidden), "ats-classic", font),
    )
  ).toString("latin1");
  expect(pdf).toContain(project);
  expect(pdf).not.toContain(portfolio);
  expect(draft.personal.portfolioUrl).toBe(portfolio);
});

test("Classic memaginasi satu blok teks panjang pada pengaturan ukuran, margin, dan spasi terbesar", async () => {
  const url = `https://example.com/${"p".repeat(180)}`;
  const resume = resumeSchema.parse({
    schemaVersion: 1,
    id: "classic-paginasi",
    createdAt: "2026-01-01T00:00:00Z",
    updatedAt: "2026-01-01T00:00:00Z",
    personal: {
      fullName: `Awal${"W".repeat(100)}Akhir`,
      summary: "Zoë, café, Łódź, ășț, Việt, résumé, €. ".repeat(260),
      portfolioUrl: url,
    },
    education: [{ id: "akhir-uji", institution: "Kampus Sintetis" }],
    design: {
      preferences: {
        "ats-classic": { fontSize: 12, margins: 20, lineSpacing: 1.5 },
      },
    },
  });

  const pdf = (
    await renderToBuffer(createTemplateDocument(resume, "ats-classic", font))
  ).toString("latin1");
  const pageCount = Number(pdf.match(/\/Count (\d+)/)?.[1]);
  expect(pageCount).toBeGreaterThan(2);
  expect(pdf.match(/\/MediaBox \[0 0 595\.\d+ 841\.\d+\]/g)).toHaveLength(
    pageCount,
  );
  expect(pdf).toContain(url);
});
