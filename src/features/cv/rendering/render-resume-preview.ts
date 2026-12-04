import type { Resume } from "../model/resume";
import { resolveDocumentFont } from "../templates/document-fonts";
import {
  resolveAvailableTemplate,
  templateRegistry,
} from "../templates/registry";

function readPhoto(photo: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("Foto tidak dapat dibuka."));
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(photo);
  });
}

export async function renderResumePreview(
  resume: Resume,
  photo?: Blob,
): Promise<Blob> {
  const [{ pdf }, { createTemplateDocument }] = await Promise.all([
    import("@react-pdf/renderer"),
    import("../templates/template-document"),
  ]);
  const templateId = resolveAvailableTemplate(resume.design.templateId);
  const preferences = resume.design.preferences[templateId];
  const font = new URL(
    resolveDocumentFont(templateId, preferences?.fontFamily).path,
    window.location.origin,
  ).href;
  const showPhoto =
    photo &&
    templateRegistry[templateId].supportsPhoto &&
    preferences?.photoVisible !== false;
  const image = showPhoto ? await readPhoto(photo) : undefined;
  return pdf(createTemplateDocument(resume, templateId, font, image)).toBlob();
}
