"use client";

import { pdf } from "@react-pdf/renderer";
import { useEffect, useState } from "react";
import { Select } from "../../components/ui/select";
import { pdfFilename } from "../../features/cv/rendering/pdf-filename";
import { PrototypeDocument, registerPrototypeFont } from "./document";
import { samples } from "./fixtures";

type Request = { sample: (typeof samples)[number] };
type Preview = { request: Request; url: string; elapsed: number };

registerPrototypeFont(
  new URL("/prototipe-pdf/Geist-Regular.ttf", window.location.origin).href,
);

export default function PreviewPrototype() {
  const [request, setRequest] = useState<Request>({ sample: samples[0] });
  const [preview, setPreview] = useState<Preview>();
  const [failed, setFailed] = useState<Request>();

  useEffect(() => {
    let current = true;
    const start = performance.now();
    void Promise.resolve()
      .then(async () => {
        if (!current) return;
        const blob = await pdf(
          <PrototypeDocument resume={request.sample.resume} />,
        ).toBlob();
        if (current) {
          setPreview({
            request,
            url: URL.createObjectURL(blob),
            elapsed: performance.now() - start,
          });
        }
      })
      .catch(() => {
        if (current) setFailed(request);
      });
    return () => {
      current = false;
    };
  }, [request]);

  useEffect(() => {
    if (preview) return () => URL.revokeObjectURL(preview.url);
  }, [preview]);

  const ready = preview?.request === request;
  const hasError = failed === request;
  const loading = !ready && !hasError;

  return (
    <section aria-label="Pembuatan PDF" className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <label htmlFor="pdf-sample">Data uji</label>
        <Select
          id="pdf-sample"
          value={request.sample.id}
          onChange={(event) => {
            const sample = samples.find(
              ({ id }) => id === event.currentTarget.value,
            );
            if (sample) setRequest({ sample });
          }}
        >
          {samples.map(({ id, label }) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </Select>
        {ready && (
          <a
            className="rounded border px-3 py-1 underline"
            href={preview.url}
            download={pdfFilename(preview.request.sample.resume.name)}
          >
            Unduh PDF
          </a>
        )}
      </div>
      {loading && <p role="status">Menyiapkan PDF…</p>}
      {hasError && (
        <div className="flex flex-wrap items-center gap-3">
          <p role="alert">PDF gagal dibuat.</p>
          <button
            type="button"
            className="rounded border px-3 py-1"
            onClick={() => setRequest({ sample: request.sample })}
          >
            Coba lagi
          </button>
        </div>
      )}
      {ready && (
        <p role="status">PDF siap ({Math.round(preview.elapsed)} ms).</p>
      )}
      {preview && (
        <>
          {!ready && <p>Pratinjau sebelumnya masih ditampilkan.</p>}
          <iframe
            className="h-[70vh] w-full border"
            src={preview.url}
            title={`Pratinjau PDF – ${preview.request.sample.label}`}
          />
          <a
            className="underline"
            href={preview.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Buka PDF di tab baru
          </a>
        </>
      )}
    </section>
  );
}
