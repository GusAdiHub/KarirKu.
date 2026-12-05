import { useEffect, useRef, useState } from "react";
import { Button } from "../../../components/ui/button";
import type { SectionId, TemplateId } from "../model/design";
import type { Resume } from "../model/resume";
import type { ResumeAction } from "../store/resume-reducer";
import {
  resolveTemplateSectionOrder,
  sameSectionRegion,
} from "../templates/document-options";
import { templateRegistry } from "../templates/registry";

const labels: Record<SectionId, string> = {
  personal: "Informasi pribadi",
  summary: "Ringkasan",
  experience: "Pengalaman kerja dan magang",
  education: "Pendidikan",
  organizations: "Organisasi",
  skills: "Keterampilan",
  projects: "Proyek",
  certifications: "Sertifikasi",
};

export function SectionSettings({
  design,
  templateId,
  dispatch,
}: {
  design: Resume["design"];
  templateId: TemplateId;
  dispatch: (action: ResumeAction) => void;
}) {
  const template = templateRegistry[templateId];
  const preferences = design.preferences[templateId];
  const order = resolveTemplateSectionOrder(
    templateId,
    preferences?.sectionOrder,
  );
  const hidden = preferences?.hiddenSections ?? [];
  const dragged = useRef<SectionId | null>(null);
  const focusAfterMove = useRef<HTMLButtonElement | null>(null);
  const [announcement, setAnnouncement] = useState("");
  useEffect(() => {
    focusAfterMove.current?.focus({ preventScroll: true });
    focusAfterMove.current = null;
  }, [preferences?.sectionOrder]);

  function move(section: SectionId, target: number) {
    const source = order.indexOf(section);
    if (
      source === -1 ||
      target < 0 ||
      target >= order.length ||
      source === target ||
      !sameSectionRegion(templateId, section, order[target])
    )
      return;

    const next = [...order];
    next.splice(source, 1);
    next.splice(target, 0, section);
    dispatch({
      type: "setSectionOrder",
      order: next,
      forTemplate: templateId,
      updatedAt: new Date().toISOString(),
    });
    setAnnouncement(
      `${labels[section]} berpindah ke urutan ${target + 1} dari ${order.length}.`,
    );
  }

  return (
    <section aria-labelledby="document-sections" className="space-y-3">
      <h3 id="document-sections" className="text-h3">
        Bagian dokumen {template.name}
      </h3>
      <p className="text-small text-muted">
        Pilih bagian yang tampil di PDF. Seret pegangan atau gunakan tombol Naik
        dan Turun untuk mengatur urutan.
      </p>
      {template.sidebarSections && (
        <p className="text-small text-muted">
          Bagian hanya dapat dipindah di dalam kolomnya.
          {templateId === "harbor" &&
            " Nama dan posisi tetap di atas kolom utama."}
        </p>
      )}
      <ol className="space-y-2">
        {order.map((section, index) => {
          const name = labels[section];
          const regionPositions = order
            .map((item, position) => ({ item, position }))
            .filter(({ item }) => sameSectionRegion(templateId, section, item))
            .map(({ position }) => position);
          return (
            <li
              key={section}
              className="rounded-control border border-border bg-surface px-3 py-1"
              onDragOver={(event) => {
                if (
                  !dragged.current ||
                  !sameSectionRegion(templateId, dragged.current, section)
                )
                  return;
                event.preventDefault();
                event.dataTransfer.dropEffect = "move";
              }}
              onDrop={(event) => {
                const source = dragged.current;
                if (!source) return;
                event.preventDefault();
                dragged.current = null;
                move(source, index);
              }}
            >
              <div className="flex flex-wrap items-center gap-x-2">
                <span
                  aria-hidden="true"
                  title={`Seret ${name}`}
                  draggable
                  className="inline-flex min-h-11 cursor-grab items-center select-none text-muted active:cursor-grabbing"
                  onDragStart={(event) => {
                    dragged.current = section;
                    event.dataTransfer.effectAllowed = "move";
                    event.dataTransfer.setData("text/plain", section);
                  }}
                  onDragEnd={() => {
                    dragged.current = null;
                  }}
                >
                  ⋮⋮
                </span>
                <label className="flex min-h-11 flex-1 items-center gap-2 text-small">
                  <input
                    type="checkbox"
                    aria-label={`Tampilkan ${name}`}
                    checked={!hidden.includes(section)}
                    className="size-4 shrink-0 accent-primary"
                    onChange={(event) =>
                      dispatch({
                        type: "setSectionVisibility",
                        section,
                        visible: event.target.checked,
                        forTemplate: templateId,
                        updatedAt: new Date().toISOString(),
                      })
                    }
                  />
                  {name}
                </label>
              </div>
              <div className="flex gap-2">
                {([-1, 1] as const).map((direction) => {
                  const target =
                    regionPositions[regionPositions.indexOf(index) + direction];
                  const enabled = target !== undefined;
                  const label = direction === -1 ? "Naik" : "Turun";
                  return (
                    <Button
                      key={direction}
                      variant="tertiary"
                      aria-label={`${label} ${name}`}
                      aria-disabled={!enabled}
                      className="aria-disabled:text-muted aria-disabled:hover:bg-transparent"
                      onClick={(event) => {
                        if (!enabled) return;
                        focusAfterMove.current = event.currentTarget;
                        move(section, target);
                      }}
                    >
                      {label}
                    </Button>
                  );
                })}
              </div>
            </li>
          );
        })}
      </ol>
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </section>
  );
}
