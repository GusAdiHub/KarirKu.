import { organizationSchema, type Resume } from "../model/resume";
import type { ResumeAction } from "../store/resume-reducer";
import { AchievementField } from "./achievement-field";
import { EntrySection } from "./entry-section";
import { ValidatedTextField } from "./validated-text-field";

const dateHint = "Isi tahun saja (YYYY) atau tahun dan bulan (YYYY-MM).";
const fields = [
  { key: "name", label: "Nama organisasi" },
  { key: "position", label: "Posisi di organisasi" },
  { key: "startDate", label: "Tanggal mulai organisasi", hint: dateHint },
  { key: "endDate", label: "Tanggal akhir organisasi", hint: dateHint },
] as const;

export function OrganizationFields({
  entries,
  dispatch,
}: {
  entries: Resume["organizations"];
  dispatch: (action: ResumeAction) => void;
}) {
  return (
    <EntrySection
      sectionId="organizations"
      title="Organisasi"
      entryLabel="organisasi"
      firstField="name"
      entries={entries}
      entryTitle={(entry) => entry.name?.trim() || entry.position}
      onAdd={(id) =>
        dispatch({
          type: "addEntry",
          collection: "organizations",
          entry: { id },
          updatedAt: new Date().toISOString(),
        })
      }
      onRemove={(id) =>
        dispatch({
          type: "removeEntry",
          collection: "organizations",
          id,
          updatedAt: new Date().toISOString(),
        })
      }
    >
      {(entry, panelId) => {
        function update(fields: Partial<Omit<typeof entry, "id">>) {
          dispatch({
            type: "updateEntry",
            collection: "organizations",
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
                schema={organizationSchema.shape[field.key]}
                savedValue={entry[field.key] ?? ""}
                onValidChange={(value) => update({ [field.key]: value })}
              />
            ))}
            <div className="grid min-w-0 gap-2">
              <label
                htmlFor={`${panelId}-responsibilities`}
                className="text-small font-semibold"
              >
                Tanggung jawab
              </label>
              <textarea
                id={`${panelId}-responsibilities`}
                rows={3}
                className="ui-input resize-y"
                value={entry.responsibilities ?? ""}
                onChange={(event) =>
                  update({ responsibilities: event.target.value })
                }
              />
            </div>
            <AchievementField
              id={`${panelId}-achievements`}
              achievements={entry.achievements}
              onChange={(achievements) => update({ achievements })}
            />
          </>
        );
      }}
    </EntrySection>
  );
}
