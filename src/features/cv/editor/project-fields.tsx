import { projectSchema, type Resume } from "../model/resume";
import type { ResumeAction } from "../store/resume-reducer";
import { EntrySection } from "./entry-section";
import { ValidatedTextField } from "./validated-text-field";

const fields = [
  {
    key: "name",
    label: "Nama proyek",
    hint: "Misalnya tugas sekolah, riset, kegiatan komunitas, atau karya untuk klien.",
  },
  { key: "role", label: "Peran dalam proyek" },
  { key: "url", label: "Tautan proyek", inputMode: "url" },
  {
    key: "repositoryUrl",
    label: "Tautan pendukung (opsional)",
    hint: "Misalnya laporan, dokumentasi, atau repositori.",
    inputMode: "url",
  },
] as const;

export function ProjectFields({
  entries,
  dispatch,
}: {
  entries: Resume["projects"];
  dispatch: (action: ResumeAction) => void;
}) {
  return (
    <EntrySection
      sectionId="projects"
      title="Proyek"
      entryLabel="proyek"
      firstField="name"
      entries={entries}
      entryTitle={(entry) => entry.name}
      onAdd={(id) =>
        dispatch({
          type: "addEntry",
          collection: "projects",
          entry: { id },
          updatedAt: new Date().toISOString(),
        })
      }
      onRemove={(id) =>
        dispatch({
          type: "removeEntry",
          collection: "projects",
          id,
          updatedAt: new Date().toISOString(),
        })
      }
    >
      {(entry, panelId) => {
        function update(fields: Partial<Omit<typeof entry, "id">>) {
          dispatch({
            type: "updateEntry",
            collection: "projects",
            id: entry.id,
            fields,
            updatedAt: new Date().toISOString(),
          });
        }
        const technologyId = `${panelId}-technologies`;
        return (
          <>
            {fields.map((field) => (
              <ValidatedTextField
                key={field.key}
                id={`${panelId}-${field.key}`}
                label={field.label}
                hint={"hint" in field ? field.hint : undefined}
                inputMode={"inputMode" in field ? field.inputMode : undefined}
                schema={projectSchema.shape[field.key]}
                savedValue={entry[field.key] ?? ""}
                onValidChange={(value) => update({ [field.key]: value })}
              />
            ))}
            <div className="grid min-w-0 gap-2">
              <label
                htmlFor={`${panelId}-description`}
                className="text-small font-semibold"
              >
                Deskripsi proyek
              </label>
              <textarea
                id={`${panelId}-description`}
                rows={3}
                className="ui-input resize-y"
                value={entry.description ?? ""}
                onChange={(event) =>
                  update({ description: event.target.value })
                }
              />
            </div>
            <div className="grid min-w-0 gap-2">
              <label
                htmlFor={technologyId}
                className="text-small font-semibold"
              >
                Alat atau metode (opsional)
              </label>
              <textarea
                id={technologyId}
                aria-describedby={`${technologyId}-hint`}
                rows={3}
                className="ui-input resize-y"
                value={entry.technologies.join("\n")}
                onChange={(event) => {
                  const value = event.target.value;
                  update({ technologies: value ? value.split("\n") : [] });
                }}
                onBlur={() => {
                  const technologies = entry.technologies
                    .map((line) => line.trim())
                    .filter(Boolean);
                  if (technologies.join("\n") !== entry.technologies.join("\n"))
                    update({ technologies });
                }}
              />
              <p id={`${technologyId}-hint`} className="text-small text-muted">
                Tulis satu alat atau metode per baris. Misalnya Excel, survei
                lapangan, atau teknik penyeduhan.
              </p>
            </div>
          </>
        );
      }}
    </EntrySection>
  );
}
