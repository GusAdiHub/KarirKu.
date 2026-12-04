import {
  documentFontFamilies,
  sectionIds,
  type SectionId,
  type TemplateId,
  type TemplatePreferences,
} from "../model/design";

type SupportedFont = NonNullable<TemplatePreferences["fontFamily"]>;

const documentFonts: readonly SupportedFont[] = documentFontFamilies;

export const availableTemplateIds = [
  "ats-classic",
  "fresh-graduate",
  "minimal-professional",
  "executive",
  "horizon",
  "studio",
] as const;
export type AvailableTemplateId = (typeof availableTemplateIds)[number];

export function resolveAvailableTemplate(
  templateId: TemplateId,
): AvailableTemplateId {
  return availableTemplateIds.find((id) => id === templateId) ?? "ats-classic";
}

type TemplateDefinition = {
  name: string;
  category: "ats" | "modern" | "creative";
  layout: "single-column" | "two-column" | "asymmetric";
  defaultSectionOrder: readonly SectionId[];
  sidebarSections?: readonly SectionId[];
  accent?: { color: string; background: string };
  supportsPhoto: boolean;
  fonts: readonly SupportedFont[];
};

export const templateRegistry: Readonly<
  Record<TemplateId, TemplateDefinition>
> = {
  "ats-classic": {
    name: "Classic",
    category: "ats",
    layout: "single-column",
    defaultSectionOrder: sectionIds,
    supportsPhoto: false,
    fonts: documentFonts,
  },
  "minimal-professional": {
    name: "Nordic",
    category: "modern",
    layout: "single-column",
    defaultSectionOrder: sectionIds,
    accent: { color: "#174D37", background: "#E6EFE8" },
    supportsPhoto: false,
    fonts: documentFonts,
  },
  "fresh-graduate": {
    name: "Graduate",
    category: "ats",
    layout: "single-column",
    defaultSectionOrder: [
      "personal",
      "summary",
      "education",
      "organizations",
      "experience",
      "skills",
      "projects",
      "certifications",
    ],
    supportsPhoto: false,
    fonts: documentFonts,
  },
  executive: {
    name: "Executive",
    category: "modern",
    layout: "single-column",
    defaultSectionOrder: sectionIds,
    accent: { color: "#23395B", background: "#E7EDF5" },
    supportsPhoto: false,
    fonts: documentFonts,
  },
  horizon: {
    name: "Horizon",
    category: "modern",
    layout: "two-column",
    defaultSectionOrder: sectionIds,
    sidebarSections: ["personal", "skills"],
    accent: { color: "#536B52", background: "#E6EDE3" },
    supportsPhoto: true,
    fonts: documentFonts,
  },
  studio: {
    name: "Studio",
    category: "creative",
    layout: "asymmetric",
    defaultSectionOrder: sectionIds,
    accent: { color: "#A45138", background: "#F6E8E1" },
    supportsPhoto: true,
    fonts: documentFonts,
  },
};
