"use client";

import { useState } from "react";
import { Button } from "../../../components/ui/button";
import { pdfFilename } from "../rendering/pdf-filename";
import type { useResumePreview } from "../rendering/use-resume-preview";

export function PdfDownload({
  name,
  preview,
}: {
  name?: string;
  preview: Pick<
    ReturnType<typeof useResumePreview>,
    "readyUrl" | "loading" | "failed"
  >;
}) {
  const { readyUrl, loading, failed } = preview;
  const [started, setStarted] = useState<string>();
  const fullName = name?.trim();

  return (
    <div className="flex flex-wrap items-center gap-2">
      {readyUrl && fullName ? (
        <a
          href={readyUrl}
          download={pdfFilename(fullName)}
          className="ui-button border-primary bg-primary text-surface hover:border-primary-hover hover:bg-primary-hover"
          onClick={() => setStarted(readyUrl)}
        >
          Unduh PDF
        </a>
      ) : (
        <Button disabled aria-describedby="pdf-download-status">
          Unduh PDF
        </Button>
      )}
      <p
        id="pdf-download-status"
        aria-live="polite"
        className="text-small text-muted"
      >
        {!fullName
          ? "Isi kolom Nama lengkap di panel Konten untuk mengunduh PDF."
          : loading
            ? "Menyiapkan PDF terbaru…"
            : failed
              ? "PDF belum siap. Coba lagi dari panel Pratinjau."
              : readyUrl && started === readyUrl
                ? "Unduhan PDF dimulai."
                : ""}
      </p>
    </div>
  );
}
