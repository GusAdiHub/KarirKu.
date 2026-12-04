import {
  defaultDocumentFont,
  type TemplateId,
  type TemplatePreferences,
} from "../model/design";
import { templateRegistry } from "./registry";

const sources = {
  Inter: "/fonts/cv/InterVariable.ttf",
  "Noto Sans": "/fonts/cv/NotoSans-Regular.ttf",
  "Noto Serif": "/fonts/cv/NotoSerif-Regular.ttf",
  "Liberation Sans": "/fonts/cv/LiberationSans-Regular.ttf",
} satisfies Record<NonNullable<TemplatePreferences["fontFamily"]>, string>;

export function resolveDocumentFont(
  templateId: TemplateId,
  requested?: TemplatePreferences["fontFamily"],
) {
  const family =
    templateRegistry[templateId].fonts.find((font) => font === requested) ??
    defaultDocumentFont;
  return { family, path: sources[family] };
}
