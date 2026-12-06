import { experienceSchema, isInternship, type Resume } from "../model/resume";
import type { ResumeAction } from "../store/resume-reducer";
import { AchievementField } from "./achievement-field";
import { EntrySection } from "./entry-section";
import { ValidatedTextField } from "./validated-text-field";

const dateHint = "Isi YYYY-MM-DD, YYYY-MM, atau YYYY.";

export function ExperienceFields({
  entries,
  dispatch,
}: {
  entries: Resume["experience"];
  dispatch: (action: ResumeAction) => void;
}) {
  function addExperience(id: string, employmentType?: string) {
    dispatch({
      type: "addEntry",
      collection: "experience",
      entry: { id, employmentType },
      updatedAt: new Date().toISOString(),
    });
  }

  return (
    <EntrySection
      sectionId="experience"
      title="Pengalaman kerja dan magang"
      entryLabel="pengalaman"
      firstField="company"
      entries={entries}
      entryTitle={(entry) => entry.company?.trim() || entry.title}
      onAdd={addExperience}
      alternateAdd={{
        label: "Tambah magang",
        onAdd: (id) => addExperience(id, "Magang"),
      }}
      onRemove={(id) =>
        dispatch({
          type: "removeEntry",
          collection: "experience",
          id,
          updatedAt: new Date().toISOString(),
        })
      }
    >
      {(entry, panelId) => {
        const internship = isInternship(entry.employmentType);
        const fields = [
          {
            key: "company",
            label: "Perusahaan atau instansi",
            hint: "Nama tempat kerja, instansi, atau usaha sendiri.",
          },
          { key: "title", label: internship ? "Peran magang" : "Jabatan" },
          { key: "employmentType", label: "Jenis kerja" },
          { key: "location", label: "Lokasi" },
          {
            key: "startDate",
            label: internship ? "Tanggal mulai magang" : "Tanggal mulai kerja",
            hint: dateHint,
          },
        ] as const;
        function update(fields: Partial<Omit<typeof entry, "id">>) {
          dispatch({
            type: "updateEntry",
            collection: "experience",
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
                datePicker={internship && field.key === "startDate"}
                schema={experienceSchema.shape[field.key]}
                savedValue={entry[field.key] ?? ""}
                onValidChange={(value) => update({ [field.key]: value })}
              />
            ))}
            <label className="flex min-h-11 items-center gap-2 text-small font-semibold">
              <input
                type="checkbox"
                className="size-4 accent-primary"
                checked={entry.current}
                onChange={(event) => update({ current: event.target.checked })}
              />
              {internship ? "Masih magang di sini" : "Masih bekerja di sini"}
            </label>
            {!entry.current && (
              <ValidatedTextField
                id={`${panelId}-endDate`}
                label={
                  internship ? "Tanggal selesai magang" : "Tanggal akhir kerja"
                }
                hint={dateHint}
                datePicker={internship}
                schema={experienceSchema.shape.endDate}
                savedValue={entry.endDate ?? ""}
                onValidChange={(value) => update({ endDate: value })}
              />
            )}
            <div className="grid min-w-0 gap-2">
              <label
                htmlFor={`${panelId}-description`}
                className="text-small font-semibold"
              >
                {internship ? "Deskripsi magang" : "Deskripsi pekerjaan"}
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
