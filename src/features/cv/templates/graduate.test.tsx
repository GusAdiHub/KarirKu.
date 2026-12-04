import { resolve } from "node:path";
import { renderToBuffer } from "@react-pdf/renderer";
import { expect, test } from "vitest";
import { resumeSchema } from "../model/resume";
import { resolveDocumentFont } from "./document-fonts";
import { createTemplateDocument } from "./template-document";

test("Graduate merender PDF A4 multihalaman dan tautan meski draf tanpa pengalaman kerja", async () => {
  const portfolio = "https://example.com/portofolio-lulusan";
  const resume = resumeSchema.parse({
    schemaVersion: 1,
    id: "graduate-uji",
    createdAt: "2026-01-01T00:00:00Z",
    updatedAt: "2026-01-01T00:00:00Z",
    personal: { fullName: "Sari Fiktif", portfolioUrl: portfolio },
    education: [
      {
        id: "kuliah-uji",
        institution: "Kampus Sintetis",
        description:
          "Catatan pendidikan sintetis berisi uraian kegiatan kuliah dan kerja kelompok.\n\n".repeat(
            60,
          ),
      },
    ],
    organizations: [{ id: "organisasi-uji", name: "Komunitas Sintetis" }],
    design: { templateId: "fresh-graduate" },
  });
  const font = resolve(
    "public",
    "." + resolveDocumentFont("fresh-graduate").path,
  );
  const pdf = (
    await renderToBuffer(createTemplateDocument(resume, "fresh-graduate", font))
  ).toString("latin1");
  const pageCount = Number(pdf.match(/\/Count (\d+)/)?.[1]);

  expect(pdf).toMatch(/^%PDF-/);
  expect(pageCount).toBeGreaterThan(1);
  expect(pdf.match(/\/MediaBox \[0 0 595\.\d+ 841\.\d+\]/g)).toHaveLength(
    pageCount,
  );
  expect(pdf).toContain("/FontFile2");
  expect(pdf).toContain(portfolio);
});
