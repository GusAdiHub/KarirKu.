"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Button } from "../../../components/ui/button";
import { templatePreferencesSchema } from "../model/design";
import type { Resume } from "../model/resume";
import { pdfFilename } from "../rendering/pdf-filename";
import { useResumePreview } from "../rendering/use-resume-preview";

export function PdfDownloadOptions({
  resume,
  photo,
  preview,
  fullName,
}: {
  resume: Resume;
  photo?: Blob;
  preview: ReturnType<typeof useResumePreview>;
  fullName: string;
}) {
  const id = useId();
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    function closeOutside(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !container.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);
  const selected = resume.design.preferences.studio?.pdfVersion ?? "digital";
  const alternate = selected === "digital" ? "print" : "digital";
  const alternateResume = useMemo(
    () =>
      open
        ? {
            ...resume,
            design: {
              ...resume.design,
              preferences: {
                ...resume.design.preferences,
                studio: templatePreferencesSchema.parse({
                  ...resume.design.preferences.studio,
                  pdfVersion: alternate,
                }),
              },
            },
          }
        : null,
    [alternate, open, resume],
  );
  const otherPreview = useResumePreview(alternateResume, photo);
  const options = [
    {
      label: "Softcopy",
      result: selected === "digital" ? preview : otherPreview,
    },
    {
      label: "Hardcopy",
      result: selected === "print" ? preview : otherPreview,
    },
  ];
  const failed = options.some(({ result }) => result.failed);

  return (
    <div
      ref={container}
      className="relative ml-auto shrink-0"
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          setOpen(false);
      }}
      onKeyDown={(event) => {
        if (!open || event.key !== "Escape") return;
        setOpen(false);
        trigger.current?.focus();
      }}
    >
      <Button
        ref={trigger}
        className="ui-dropdown-trigger"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        Unduh PDF
      </Button>
      <div
        id={id}
        role="group"
        aria-label="Pilihan unduhan PDF"
        hidden={!open}
        className="ui-dropdown-panel w-44"
      >
        {options.map(({ label, result }) =>
          result.readyUrl ? (
            <a
              key={label}
              href={result.readyUrl}
              download={pdfFilename(fullName)}
              aria-label={`Unduh PDF ${label}`}
              className="ui-dropdown-item"
            >
              {label}
            </a>
          ) : (
            <button
              key={label}
              type="button"
              disabled
              aria-label={`Unduh PDF ${label}`}
              className="ui-dropdown-item"
            >
              {label}
            </button>
          ),
        )}
        {options.some(({ result }) => result.loading) && (
          <p className="px-3 text-small text-muted" aria-live="polite">
            Menyiapkan PDF…
          </p>
        )}
        {failed && (
          <>
            <p className="px-3 text-small text-error" role="alert">
              Sebagian PDF belum siap.
            </p>
            <Button
              variant="secondary"
              onClick={() => {
                for (const { result } of options)
                  if (result.failed) result.retry();
              }}
            >
              Coba lagi
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
