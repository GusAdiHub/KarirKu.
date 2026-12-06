import { certificationSchema, type Resume } from "../model/resume";
import type { ResumeAction } from "../store/resume-reducer";
import { EntrySection } from "./entry-section";
import { ValidatedTextField } from "./validated-text-field";

const dateHint =
  "Pilih dari kalender atau ketik, misalnya 2026-08-03, 2026-08, atau 2026.";

const fields = [
  { key: "name", label: "Nama sertifikasi" },
  { key: "issuer", label: "Penerbit" },
  { key: "issueDate", label: "Tanggal terbit", datePicker: true },
  {
    key: "expirationDate",
    label: "Tanggal kedaluwarsa (opsional)",
    datePicker: true,
  },
  {
    key: "credentialUrl",
    label: "Tautan kredensial (opsional)",
    inputMode: "url",
  },
] as const;

export function CertificationFields({
  entries,
  dispatch,
}: {
  entries: Resume["certifications"];
  dispatch: (action: ResumeAction) => void;
}) {
  return (
    <EntrySection
      sectionId="certifications"
      title="Sertifikasi"
      entryLabel="sertifikasi"
      firstField="name"
      entries={entries}
      entryTitle={(entry) => entry.name?.trim() || entry.issuer}
      onAdd={(id) =>
        dispatch({
          type: "addEntry",
          collection: "certifications",
          entry: { id },
          updatedAt: new Date().toISOString(),
        })
      }
      onRemove={(id) =>
        dispatch({
          type: "removeEntry",
          collection: "certifications",
          id,
          updatedAt: new Date().toISOString(),
        })
      }
    >
      {(entry, panelId) =>
        fields.map((field) => (
          <ValidatedTextField
            key={field.key}
            id={`${panelId}-${field.key}`}
            label={field.label}
            hint={"datePicker" in field ? dateHint : undefined}
            datePicker={"datePicker" in field}
            inputMode={"inputMode" in field ? field.inputMode : undefined}
            schema={certificationSchema.shape[field.key]}
            savedValue={entry[field.key] ?? ""}
            onValidChange={(value) =>
              dispatch({
                type: "updateEntry",
                collection: "certifications",
                id: entry.id,
                fields: { [field.key]: value },
                updatedAt: new Date().toISOString(),
              })
            }
          />
        ))
      }
    </EntrySection>
  );
}
