import {
  resolveSectionOrder,
  type SectionId,
  type TemplateId,
} from "../model/design";
import { templateRegistry } from "./registry";

export const colorPresets = [
  { name: "Monochrome", color: "#18181B", background: "#F4F4F5" },
  { name: "Forest Green", color: "#174D37", background: "#E6EFE8" },
  { name: "Navy Blue", color: "#23395B", background: "#E7EDF5" },
  { name: "Royal Indigo", color: "#4F46A5", background: "#EEECFA" },
  { name: "Terracotta", color: "#A45138", background: "#F6E8E1" },
  { name: "Burgundy", color: "#783345", background: "#F5E7EB" },
  { name: "Sage Green", color: "#536B52", background: "#E6EDE3" },
  { name: "Mustard", color: "#9B7025", background: "#F7EED9" },
  { name: "Slate Blue", color: "#486581", background: "#E5EDF4" },
] as const;

const ink = "#171717";
const white = "#FFFFFF";

function luminance(hex: string) {
  const channels = [1, 3, 5].map((offset) => {
    const level = Number.parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return level <= 0.04045 ? level / 12.92 : ((level + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

export function contrastRatio(first: string, second: string) {
  const a = luminance(first);
  const b = luminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

export function resolveDocumentColors(templateId: TemplateId, custom?: string) {
  const defaults = templateRegistry[templateId].accent;
  if (!defaults)
    return { accent: ink, background: white, heading: ink, onAccent: white };

  const accent = custom?.toUpperCase() ?? defaults.color;
  const preset = colorPresets.find(({ color }) => color === accent);
  const background = custom
    ? (preset?.background ?? white)
    : defaults.background;
  const whiteContrast = contrastRatio(accent, white);
  const heading = whiteContrast >= 4.5 ? accent : ink;
  const onAccent = whiteContrast >= 4.5 ? white : "#000000";

  return { accent, background, heading, onAccent };
}

export function sameSectionRegion(
  templateId: TemplateId,
  a: SectionId,
  b: SectionId,
) {
  const sidebar = templateRegistry[templateId].sidebarSections ?? [];
  return sidebar.includes(a) === sidebar.includes(b);
}

export function resolveTemplateSectionOrder(
  templateId: TemplateId,
  preferred?: readonly SectionId[],
) {
  const { defaultSectionOrder, sidebarSections } = templateRegistry[templateId];
  const order = resolveSectionOrder(defaultSectionOrder, preferred);
  if (!sidebarSections?.length) return order;

  const sidebar = order
    .filter((section) => sidebarSections.includes(section))
    .values();
  const main = order
    .filter((section) => !sidebarSections.includes(section))
    .values();
  return defaultSectionOrder.map((section) => {
    const region = sidebarSections.includes(section) ? sidebar : main;
    return region.next().value ?? section;
  });
}
