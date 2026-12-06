import { resolve } from "node:path";
import { Font, Link, Page, Text, renderToBuffer } from "@react-pdf/renderer";
import { expect, test, vi } from "vitest";
import { sectionIds, templateIds } from "../model/design";
import { resumeSchema } from "../model/resume";
import { resolveDocumentColors } from "../templates/document-options";
import { templateRegistry } from "../templates/registry";
import { createResumeDocument, type ResumePdfLayout } from "./resume-document";

function exampleResume() {
  return resumeSchema.parse({
    schemaVersion: 1,
    id: "cv-uji",
    title: "CV Sintetis",
    createdAt: "2026-12-03T00:00:00Z",
    updatedAt: "2026-12-03T00:00:00Z",
    personal: {
      fullName: "Ayu Fiktif",
      summary: "Ringkasan sintetis – résumé",
    },
    design: {
      templateId: "studio",
      preferences: {
        studio: {
          sectionOrder: ["skills", "experience"],
          hiddenSections: ["summary"],
          fontSize: 12,
        },
      },
    },
  });
}

test("registri berisi sebelas ID sesuai skema dan mendefinisikan kemampuan desain", () => {
  expect(Object.keys(templateRegistry)).toEqual([...templateIds]);
  expect(
    Object.entries(templateRegistry)
      .filter(([, template]) => template.category === "ats")
      .map(([id]) => id),
  ).toEqual(["ats-classic", "fresh-graduate"]);
  expect(
    Object.entries(templateRegistry)
      .filter(([, template]) => template.supportsPhoto)
      .map(([id]) => id),
  ).toEqual(["horizon", "harbor", "studio", "pop", "collage", "gallery"]);
  expect(templateRegistry.horizon.sidebarSections).toEqual([
    "personal",
    "skills",
  ]);
  expect(templateRegistry.harbor.sidebarSections).toEqual([
    "personal",
    "education",
    "skills",
  ]);
  expect(templateRegistry["ats-classic"].accent).toBeUndefined();
  expect(templateRegistry["fresh-graduate"].accent).toBeUndefined();
  for (const template of Object.values(templateRegistry)) {
    expect([...template.defaultSectionOrder].sort()).toEqual(
      [...sectionIds].sort(),
    );
    expect(template.fonts).toEqual([
      "Inter",
      "Noto Sans",
      "Noto Serif",
      "Liberation Sans",
    ]);
  }
});

test("kontrak menyediakan preferensi template, urutan lengkap, visibilitas, dan data CV yang sama", () => {
  const resume = exampleResume();
  const renderPages = vi.fn<ResumePdfLayout>(({ pageSize }) => (
    <Page size={pageSize} />
  ));
  const document = createResumeDocument(resume, renderPages);
  expect(document.props.title).toBe("CV Sintetis");
  expect(renderPages).toHaveBeenCalledWith({
    resume,
    template: templateRegistry.studio,
    preferences: resume.design.preferences.studio,
    colors: resolveDocumentColors("studio"),
    sections: [
      "skills",
      "experience",
      "personal",
      "education",
      "organizations",
      "projects",
      "certifications",
    ],
    pageSize: { width: "210mm", height: "297mm" },
    paperWidthMm: 210,
  });
  createResumeDocument(resume, renderPages, "fresh-graduate");
  expect(renderPages).toHaveBeenLastCalledWith({
    resume,
    template: templateRegistry["fresh-graduate"],
    preferences: { fontSize: 11, margins: 16, lineSpacing: 1.35 },
    colors: resolveDocumentColors("fresh-graduate"),
    sections: [
      "personal",
      "summary",
      "education",
      "organizations",
      "experience",
      "skills",
      "projects",
      "certifications",
    ],
    pageSize: { width: "210mm", height: "297mm" },
    paperWidthMm: 210,
  });
  expect(resume).toEqual(exampleResume());
});

test("renderer menghasilkan PDF A4 dua halaman dari data sintetis dan font lokal", async () => {
  const fontFamily = "Geist K-018";
  Font.register({
    family: fontFamily,
    src: resolve("public/prototipe-pdf/Geist-Regular.ttf"),
  });
  const resume = exampleResume();
  const document = createResumeDocument(
    resume,
    ({ resume, pageSize }) => [
      <Page key="name" size={pageSize} style={{ fontFamily }}>
        <Text>{resume.personal.fullName}</Text>
        <Link src="https://example.com/portofolio">Portofolio sintetis</Link>
      </Page>,
      <Page key="summary" size={pageSize} style={{ fontFamily }}>
        <Text>{resume.personal.summary}</Text>
      </Page>,
    ],
    "ats-classic",
  );

  const pdf = (await renderToBuffer(document)).toString("latin1");
  expect(pdf).toMatch(/^%PDF-/);
  expect(pdf).toMatch(/\/Count 2\b/);
  expect(pdf.match(/\/MediaBox \[0 0 595\.\d+ 841\.\d+\]/g)).toHaveLength(2);
  expect(pdf).toContain("/FontFile2");
  expect(pdf).toContain("https://example.com/portofolio");
});
