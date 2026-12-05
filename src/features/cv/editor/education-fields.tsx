import { educationSchema, type Resume } from "../model/resume";
import type { ResumeAction } from "../store/resume-reducer";
import { EntrySection } from "./entry-section";
import { ValidatedTextField } from "./validated-text-field";

const dateHint = "Isi tahun saja (YYYY) atau tahun dan bulan (YYYY-MM).";

const fields = [
  { key: "institution", label: "Institusi" },
  {
    key: "degree",
    label: "Jenjang atau gelar",
    hint: "Misalnya SD, SMP, SMA/SMK, D3, atau S1.",
  },
  { key: "field", label: "Jurusan (opsional)" },
  { key: "startDate", label: "Tanggal mulai", hint: dateHint },
] as const;

export function EducationFields({
  entries,
  dispatch,
}: {
  entries: Resume["education"];
  dispatch: (action: ResumeAction) => void;
}) {
  return (
    <EntrySection
      sectionId="education"
      title="Pendidikan"
      entryLabel="pendidikan"
      inlineMoveButtons
      firstField="institution"
      entries={entries}
      entryTitle={(entry) => entry.institution}
      onAdd={(id) =>
        dispatch({
          type: "addEntry",
          collection: "education",
          entry: { id },
          updatedAt: new Date().toISOString(),
        })
      }
      onRemove={(id) =>
        dispatch({
          type: "removeEntry",
          collection: "education",
          id,
          updatedAt: new Date().toISOString(),
        })
      }
      onMove={(id, toIndex) =>
        dispatch({
          type: "moveEntry",
          collection: "education",
          id,
          toIndex,
          updatedAt: new Date().toISOString(),
        })
      }
    >
      {(entry, panelId) => {
        function update(fields: Partial<Omit<typeof entry, "id">>) {
          dispatch({
            type: "updateEntry",
            collection: "education",
            id: entry.id,
            fields,
            updatedAt: new Date().toISOString(),
          });
        }
        return (
          <>
            {fields.map((field) => (
              <ValidatedTextField
                key={field.key}
                id={`${panelId}-${field.key}`}
                label={field.label}
                hint={"hint" in field ? field.hint : undefined}
                schema={educationSchema.shape[field.key]}
                savedValue={entry[field.key] ?? ""}
                onValidChange={(value) => update({ [field.key]: value })}
              />
            ))}
            <label className="flex min-h-11 items-center gap-2 text-small font-semibold">
              <input
                type="checkbox"
                className="size-4 accent-primary"
                checked={entry.current ?? false}
                onChange={(event) => update({ current: event.target.checked })}
              />
              Masih menempuh pendidikan
            </label>
            {!entry.current && (
              <ValidatedTextField
                id={`${panelId}-endDate`}
                label="Tanggal lulus"
                hint={dateHint}
                schema={educationSchema.shape.endDate}
                savedValue={entry.endDate ?? ""}
                onValidChange={(value) => update({ endDate: value })}
              />
            )}
            <ValidatedTextField
              id={`${panelId}-gpa`}
              label="IPK (opsional)"
              schema={educationSchema.shape.gpa}
              savedValue={entry.gpa ?? ""}
              onValidChange={(value) => update({ gpa: value })}
            />
            <div className="grid min-w-0 gap-2">
              <label
                htmlFor={`${panelId}-description`}
                className="text-small font-semibold"
              >
                Deskripsi pendidikan
              </label>
              <textarea
                id={`${panelId}-description`}
                className="ui-input resize-y"
                rows={3}
                value={entry.description ?? ""}
                onChange={(event) =>
                  update({ description: event.target.value })
                }
              />
            </div>
          </>
        );
      }}
    </EntrySection>
  );
}
