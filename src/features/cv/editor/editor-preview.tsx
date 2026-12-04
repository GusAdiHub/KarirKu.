"use client";

import { useState } from "react";
import { Button } from "../../../components/ui/button";
import type { Resume } from "../model/resume";
import type { useResumePreview } from "../rendering/use-resume-preview";

const zoomOptions = [
  ["view=FitH", "Sesuai lebar"],
  ["zoom=75", "75%"],
  ["zoom=100", "100%"],
  ["zoom=125", "125%"],
  ["zoom=150", "150%"],
];

export function EditorPreview({
  resume,
  preview,
}: {
  resume: Resume | null;
  preview: ReturnType<typeof useResumePreview>;
}) {
  const [zoom, setZoom] = useState(zoomOptions[0][0]);
  const { url, templateName, loading, failed, retry } = preview;
  const source = url ? `${url}#${zoom}` : undefined;
  const embedsPdf = Boolean(source && navigator.pdfViewerEnabled !== false);

  return (
    <div className="mt-4 space-y-3">
      {source && (
        <div className="flex flex-wrap items-end gap-3">
          <div className="grid gap-1">
            <label htmlFor="preview-zoom" className="text-small font-semibold">
              Pembesaran
            </label>
            <select
              id="preview-zoom"
              className="ui-input"
              value={zoom}
              onChange={(event) => setZoom(event.target.value)}
            >
              {zoomOptions.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <a
            href={source}
            target="_blank"
            rel="noreferrer"
            className="ui-button border-input-border bg-surface text-ink hover:bg-selected"
          >
            Buka pratinjau di tab baru
          </a>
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
