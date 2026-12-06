"use client";

import { useEffect, useState } from "react";
import type { Resume } from "../model/resume";
import {
  resolveAvailableTemplate,
  templateRegistry,
} from "../templates/registry";
import { schedulePreview } from "./preview-request";
import { renderResumePreview } from "./render-resume-preview";

type Request = { resume: Resume; attempt: number; photo?: Blob };

export function useResumePreview(resume: Resume | null, photo?: Blob) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<{ request: Request; url: string }>();
  const [failure, setFailure] = useState<Request>();

  useEffect(() => {
    if (!resume) return;
    const request = { resume, attempt, photo };
    return schedulePreview(
      () => renderResumePreview(resume, photo),
      (blob) => setResult({ request, url: URL.createObjectURL(blob) }),
      () => setFailure(request),
    );
  }, [resume, attempt, photo]);

  const visible =
    resume && result?.request.resume.id === resume.id ? result : undefined;
  useEffect(() => {
    if (!result) return;
    if (result !== visible) {
      URL.revokeObjectURL(result.url);
      return;
    }
    return () => URL.revokeObjectURL(result.url);
  }, [result, visible]);

  const failed = Boolean(
    failure &&
    failure.resume === resume &&
    failure.attempt === attempt &&
    failure.photo === photo,
  );
  const ready = Boolean(
    result &&
    result.request.resume === resume &&
    result.request.attempt === attempt &&
    result.request.photo === photo,
  );

  return {
    url: visible?.url,
    pdfVersion:
      visible?.request.resume.design.preferences.studio?.pdfVersion ??
      "digital",
    templateName: visible
      ? templateRegistry[
          resolveAvailableTemplate(visible.request.resume.design.templateId)
        ].name
      : undefined,
    readyUrl: ready ? visible?.url : undefined,
    loading: Boolean(resume && !failed && !ready),
    failed,
    retry: () => setAttempt((value) => value + 1),
  };
}
