"use client";

import Image from "next/image";
import { useState } from "react";
import { TextField } from "../../../components/ui/text-field";
import { useResumePreview } from "../rendering/use-resume-preview";
import { resumeReducer } from "../store/resume-reducer";
import { classicSample } from "./sample";

export function ClassicShowcase() {
  const [sample, setSample] = useState(classicSample);
  const { url, loading, failed } = useResumePreview(
    sample === classicSample ? null : sample,
  );

  return (
    <div className="overflow-hidden rounded-panel border border-border bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-border px-6 py-4">
        <h2 className="text-body-large font-semibold" id="contoh-editor">
          Coba editor Classic
        </h2>
        <span className="text-caption text-muted">Data contoh</span>
      </div>
      <div className="grid lg:grid-cols-[minmax(16rem,0.75fr)_minmax(0,1.25fr)]">
        <div className="space-y-4 px-4 py-6 sm:px-6">
          {(
            [
              { key: "fullName", label: "Nama lengkap" },
              { key: "professionalTitle", label: "Posisi profesional" },
            ] as const
          ).map(({ key, label }) => (
            <TextField
              key={key}
              id={`demo-${key}`}
              label={label}
              value={sample.personal[key] ?? ""}
              autoComplete="off"
              onChange={(event) => {
                const value = event.target.value;
                setSample((current) =>
                  resumeReducer(current, {
                    type: "updatePersonal",
                    fields: { [key]: value },
                    updatedAt: new Date().toISOString(),
                  }),
                );
              }}
            />
          ))}
          <p className="text-small text-muted">
            Perubahan pada contoh ini tidak disimpan ke drafmu.
          </p>
          <p role="status" className="text-small text-muted">
            {failed
              ? "Pratinjau gagal diperbarui. Ubah isian untuk mencoba lagi."
              : loading
                ? "Memperbarui pratinjau…"
                : ""}
          </p>
        </div>
        <div className="flex flex-col items-center gap-3 bg-preview-canvas p-4 sm:px-8 sm:py-6">
          {url ? (
            <iframe
              title="Pratinjau dokumen Classic"
              src={url}
              className="aspect-[210/297] w-full max-w-[29rem] border border-border bg-surface"
            />
          ) : (
            <Image
              src="/contoh/classic.png"
              alt="Contoh CV Classic satu kolom dengan nama di tengah dan judul bagian bergaris"
              width={839}
              height={1187}
              unoptimized
              className="w-full max-w-[29rem] border border-border bg-surface shadow-sm"
            />
          )}
          <a
            href={url ?? "/contoh/classic.pdf"}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center rounded-control px-2 text-small font-semibold text-primary underline underline-offset-4"
          >
            Buka PDF contoh
          </a>
        </div>
      </div>
    </div>
  );
}
