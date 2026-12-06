import {
  Document,
  type DocumentProps,
  type PageProps,
} from "@react-pdf/renderer";
import type { ReactElement } from "react";
import {
  documentPaperSizes,
  templatePreferencesSchema,
  type SectionId,
  type TemplateId,
  type TemplatePreferences,
} from "../model/design";
import type { Resume } from "../model/resume";
import {
  resolveDocumentColors,
  resolveTemplateSectionOrder,
} from "../templates/document-options";
import { templateRegistry } from "../templates/registry";

type LayoutProps = {
  resume: Resume;
  template: (typeof templateRegistry)[TemplateId];
  preferences: TemplatePreferences;
  sections: readonly SectionId[];
  colors: ReturnType<typeof resolveDocumentColors>;
  pageSize: NonNullable<PageProps["size"]>;
  paperWidthMm: number;
};

export type ResumePdfLayout = (
  props: LayoutProps,
) => ReactElement<PageProps> | ReactElement<PageProps>[];

export function createResumeDocument(
  resume: Resume,
  renderPages: ResumePdfLayout,
  templateId = resume.design.templateId,
): ReactElement<DocumentProps> {
  const template = templateRegistry[templateId];
  const preferences =
    resume.design.preferences[templateId] ??
    templatePreferencesSchema.parse({});
  const hidden = new Set(preferences.hiddenSections);
  const sections = resolveTemplateSectionOrder(
    templateId,
    preferences.sectionOrder,
  ).filter((section) => !hidden.has(section));
  const [paperWidthMm, paperHeightMm] =
    documentPaperSizes[resume.design.paperSize];

  return (
    <Document title={resume.title.trim() || "CV"}>
      {renderPages({
        resume,
        template,
        preferences,
        sections,
        colors: resolveDocumentColors(templateId, preferences.accentColor),
        pageSize: { width: `${paperWidthMm}mm`, height: `${paperHeightMm}mm` },
        paperWidthMm,
      })}
    </Document>
  );
}
