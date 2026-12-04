import { useEffect, useRef, useState } from "react";
import { Button } from "../../../components/ui/button";
import { skillSchema, type Resume } from "../model/resume";
import type { ResumeAction } from "../store/resume-reducer";
import { EntrySection } from "./entry-section";
import { ValidatedTextField } from "./validated-text-field";

type Skill = Resume["skills"][number];

const categoryLabels: Record<NonNullable<Skill["category"]>, string> = {
  technical: "Teknis",
  soft: "Soft skill",
  tools: "Alat",
  languages: "Bahasa",
};

const categorySchema = skillSchema.shape.category.unwrap();

export function SkillFields({
  entries,
  dispatch,
}: {
  entries: Skill[];
  dispatch: (action: ResumeAction) => void;
}) {
  const focusAfterMove = useRef<HTMLButtonElement | null>(null);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    focusAfterMove.current?.focus({ preventScroll: true });
    focusAfterMove.current = null;
  }, [entries]);

  return (
    <EntrySection
      sectionId="skills"
      title="Keterampilan"
      entryLabel="keterampilan"
      firstField="name"
      entries={entries}
      entryTitle={(entry) => entry.name}
      onAdd={(id) =>
        dispatch({
          type: "addEntry",
          collection: "skills",
          entry: { id },
          updatedAt: new Date().toISOString(),
        })
      }
      onRemove={(id) =>
        dispatch({
          type: "removeEntry",
          collection: "skills",
          id,
          updatedAt: new Date().toISOString(),
        })
      }
      sectionFeedback={
        <p aria-live="polite" className="sr-only">
          {announcement}
        </p>
      }
      entryActions={(entry, index) => {
        if (entries.length < 2) return null;
        const label = entry.name?.trim() || `Keterampilan ${index + 1}`;
        return (
          <div className="flex gap-2 px-3 pb-2">
            {([-1, 1] as const).map((direction) => {
              const toIndex = index + direction;
              const canMove = toIndex >= 0 && toIndex < entries.length;
              const action = direction === -1 ? "Naikkan" : "Turunkan";
              return (
                <Button
                  key={direction}
                  variant="tertiary"
                  aria-label={`${action} ${label}`}
                  aria-disabled={!canMove}
                  className="aria-disabled:text-muted aria-disabled:hover:bg-transparent"
                  onClick={(event) => {
                    if (!canMove) return;
                    focusAfterMove.current = event.currentTarget;
                    dispatch({
                      type: "moveEntry",
                      collection: "skills",
                      id: entry.id,
                      toIndex,
                      updatedAt: new Date().toISOString(),
                    });
                    setAnnouncement(
                      `${label} berpindah ke urutan ${toIndex + 1} dari ${entries.length}.`,
                    );
                  }}
                >
                  {direction === -1 ? "Naik" : "Turun"}
                </Button>
              );
            })}
          </div>
        );
      }}
    >
      {(entry, panelId) => {
        function update(fields: Partial<Omit<Skill, "id">>) {
          dispatch({
            type: "updateEntry",
            collection: "skills",
            id: entry.id,
            fields,
            updatedAt: new Date().toISOString(),
          });
        }
        return (
          <>
            <ValidatedTextField
              id={`${panelId}-name`}
              label="Nama keterampilan"
              schema={skillSchema.shape.name}
              savedValue={entry.name ?? ""}
              onValidChange={(name) => update({ name })}
            />
            <div className="grid min-w-0 gap-2">
              <label
                htmlFor={`${panelId}-category`}
                className="text-small font-semibold"
              >
                Kategori keterampilan
              </label>
              <select
                id={`${panelId}-category`}
                className="ui-input"
                value={entry.category ?? ""}
                onChange={(event) => {
                  const value = event.target.value;
                  if (value === "") {
                    update({ category: undefined });
                    return;
                  }
                  const category = categorySchema.safeParse(value);
                  if (category.success) update({ category: category.data });
                }}
              >
                <option value="">Belum dikategorikan</option>
                {categorySchema.options.map((value) => (
                  <option key={value} value={value}>
                    {categoryLabels[value]}
                  </option>
                ))}
              </select>
            </div>
          </>
        );
      }}
    </EntrySection>
  );
}
