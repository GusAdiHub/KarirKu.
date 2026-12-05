import {
  documentFontFamilies,
  sectionIds,
  templateIds,
  type SectionId,
  type TemplateId,
  type TemplatePreferences,
} from "../model/design";

type SupportedFont = NonNullable<TemplatePreferences["fontFamily"]>;

const documentFonts: readonly SupportedFont[] = documentFontFamilies;

export const availableTemplateIds = templateIds;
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
  "minimal-professional": {
    name: "Nordic",
    category: "modern",
    layout: "single-column",
    defaultSectionOrder: sectionIds,
    accent: { color: "#174D37", background: "#E6EFE8" },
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
  metro: {
    name: "Metro",
    category: "modern",
    layout: "single-column",
    defaultSectionOrder: sectionIds,
    accent: { color: "#126B69", background: "#DFF4EF" },
    supportsPhoto: false,
    fonts: documentFonts,
  },
  harbor: {
    name: "Harbor",
    category: "modern",
    layout: "two-column",
    defaultSectionOrder: sectionIds,
    sidebarSections: ["personal", "education", "skills"],
    accent: { color: "#15334C", background: "#DDECF1" },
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
  pop: {
    name: "Pop",
    category: "creative",
    layout: "single-column",
    defaultSectionOrder: sectionIds,
    accent: { color: "#A11663", background: "#FCE4F2" },
    supportsPhoto: true,
    fonts: documentFonts,
  },
  collage: {
    name: "Collage",
    category: "creative",
    layout: "asymmetric",
    defaultSectionOrder: sectionIds,
    accent: { color: "#50358E", background: "#EEE5FF" },
    supportsPhoto: true,
    fonts: documentFonts,
  },
  gallery: {
    name: "Gallery",
    category: "creative",
    layout: "asymmetric",
    defaultSectionOrder: [
      "personal",
      "summary",
      "projects",
      "experience",
      "education",
      "skills",
      "organizations",
      "certifications",
    ],
    accent: { color: "#153D59", background: "#E5F1FF" },
    supportsPhoto: true,
    fonts: documentFonts,
  },
};
