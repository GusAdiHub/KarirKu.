"use client";

import { useId, useState } from "react";
import { Button } from "../../../components/ui/button";
import { Select } from "../../../components/ui/select";
import {
  documentPdfVersionSchema,
  type TemplatePreferences,
} from "../model/design";
import type { Resume } from "../model/resume";
import type { useResumePreview } from "../rendering/use-resume-preview";

const zoomOptions = [
  ["view=FitH", "Sesuai lebar"],
  ["zoom=75", "75%"],
  ["zoom=100", "100%"],
  ["zoom=125", "125%"],
  ["zoom=150", "150%"],
];

const pdfVersionOptions = [
  ["digital", "Softcopy"],
  ["print", "Hardcopy"],
] as const;

export function EditorPreview({
  resume,
  preview,
  pdfVersions,
}: {
  resume: Resume | null;
  preview: ReturnType<typeof useResumePreview>;
  pdfVersions?: {
    selected: NonNullable<TemplatePreferences["pdfVersion"]>;
    onChange: (version: NonNullable<TemplatePreferences["pdfVersion"]>) => void;
  };
}) {
  const [zoom, setZoom] = useState(zoomOptions[0][0]);
  const zoomId = useId();
  const { templateName, loading, failed, retry } = preview;
  const url =
    pdfVersions &&
    (templateName !== "Studio" || preview.pdfVersion !== pdfVersions.selected)
      ? undefined
      : preview.url;
  const source = url ? `${url}#${zoom}` : undefined;
  const embedsPdf = Boolean(source && navigator.pdfViewerEnabled !== false);

  return (
    <div className="mt-4 space-y-3">
      {(pdfVersions || source) && (
        <div className="flex flex-wrap items-end gap-3">
          <div
            className={
              pdfVersions
                ? "grid w-full min-w-0 grid-cols-2 gap-3 sm:w-auto sm:grid-cols-[9rem_9rem]"
                : "grid w-36"
            }
          >
            {pdfVersions && (
              <label className="grid min-w-0 gap-1 text-small font-semibold">
                Versi pratinjau
                <Select
                  value={pdfVersions.selected}
                  onChange={(event) => {
                    const version = documentPdfVersionSchema.safeParse(
                      event.target.value,
                    );
                    if (version.success) pdfVersions.onChange(version.data);
                  }}
                >
                  {pdfVersionOptions.map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </Select>
              </label>
            )}
            {source && (
              <div className="grid min-w-0 gap-1">
                <label htmlFor={zoomId} className="text-small font-semibold">
                  Pembesaran
                </label>
                <Select
                  id={zoomId}
                  value={zoom}
                  onChange={(event) => setZoom(event.target.value)}
                >
                  {zoomOptions.map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </Select>
              </div>
            )}
          </div>
          {source && (
            <a
              href={source}
              target="_blank"
              rel="noreferrer"
              className="ui-button border-input-border bg-surface text-ink hover:bg-selected"
            >
              Buka pratinjau di tab baru
            </a>
          )}
        </div>
      )}
      {!resume && (
        <p className="text-small text-muted">
          Isi data CV untuk melihat pratinjau.
        </p>
      )}
      {loading && (
        <p aria-live="polite" className="text-small text-muted">
          {url
            ? "Memperbarui pratinjau. Versi sebelumnya masih tampil."
            : "Membuat pratinjau…"}
        </p>
      )}
      {failed && (
        <div className="flex flex-wrap items-center gap-3">
          <p role="alert" className="text-small text-error">
            {url
              ? "Pratinjau gagal diperbarui. Versi sebelumnya masih tampil."
              : "Pratinjau gagal dibuat."}
          </p>
          <Button variant="secondary" onClick={retry}>
            Coba lagi
          </Button>
        </div>
      )}
      {source && embedsPdf && (
        // Mulai dengan panel miniatur tertutup untuk mengurangi pergeseran pratinjau.
        <iframe
          key={source}
          title={`Pratinjau PDF CV ${templateName}`}
          src={`${source}&navpanes=0`}
          className="h-[68dvh] min-h-72 w-full rounded-control border border-input-border bg-surface"
        />
      )}
      {source && !embedsPdf && (
        <p className="text-small text-muted">
          Buka pratinjau di tab baru untuk melihat dokumen.
        </p>
      )}
    </div>
  );
}
