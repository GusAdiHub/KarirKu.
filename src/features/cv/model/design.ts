import { z } from "../../../lib/zod";

export const templateIds = [
  "ats-classic",
  "fresh-graduate",
  "minimal-professional",
  "executive",
  "horizon",
  "metro",
  "harbor",
  "studio",
  "pop",
  "collage",
  "gallery",
] as const;

export const sectionIds = [
  "personal",
  "summary",
  "experience",
  "education",
  "organizations",
  "skills",
  "projects",
  "certifications",
] as const;

const templateIdSchema = z.enum(templateIds);
const sectionIdSchema = z.enum(sectionIds);
const uniqueSections = z
  .array(sectionIdSchema)
  .refine((sections) => new Set(sections).size === sections.length, {
    message: "ID bagian tidak boleh berulang.",
  })
  .optional();

export const documentFontSizes = [10, 11, 12] as const;
export const documentFontFamilies = [
  "Inter",
  "Noto Sans",
  "Noto Serif",
  "Liberation Sans",
] as const;
export const defaultDocumentFont = "Inter";
export const documentMargins = [12, 16, 20] as const;
export const documentLineSpacings = [1.15, 1.35, 1.5] as const;
export const documentPdfVersionSchema = z.enum(["digital", "print"]);
export const documentPaperSizeSchema = z.enum(["A4", "F4", "Letter"]);
export type DocumentPaperSize = z.infer<typeof documentPaperSizeSchema>;
export const documentPaperSizes = {
  A4: [210, 297],
  F4: [210, 330],
  Letter: [215.9, 279.4],
} as const satisfies Record<DocumentPaperSize, readonly [number, number]>;
export const accentHexSchema = z.string().regex(/^#[0-9a-f]{6}$/i, {
  message: "Gunakan warna HEX enam digit, misalnya #174D37.",
});

export const templatePreferencesSchema = z.strictObject({
  sectionOrder: uniqueSections,
  hiddenSections: uniqueSections,
  fontFamily: z.enum(documentFontFamilies).optional(),
  fontSize: z.literal(documentFontSizes).default(11),
  accentColor: accentHexSchema.optional(),
  margins: z.literal(documentMargins).default(16),
  lineSpacing: z.literal(documentLineSpacings).default(1.35),
  photoVisible: z.boolean().optional(),
  pdfVersion: documentPdfVersionSchema.optional(),
  language: z.string().trim().min(1).optional(),
});

export const resumeDesignSchema = z.strictObject({
  templateId: templateIdSchema.default("ats-classic"),
  paperSize: documentPaperSizeSchema.default("A4"),
  preferences: z
    .partialRecord(templateIdSchema, templatePreferencesSchema)
    .default({}),
});

export type TemplateId = z.infer<typeof templateIdSchema>;
export type SectionId = z.infer<typeof sectionIdSchema>;
export type TemplatePreferences = z.infer<typeof templatePreferencesSchema>;

export function resolveSectionOrder(
  defaults: readonly SectionId[],
  preferred?: readonly SectionId[],
): SectionId[] {
  return [...new Set([...(preferred ?? []), ...defaults])];
}
