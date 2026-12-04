import type { HTMLAttributes } from "react";
import { ValidatedTextField } from "./validated-text-field";
import { personalSchema, type Resume } from "../model/resume";

type Personal = Resume["personal"];
type TextKey = Exclude<keyof Personal, "summary">;
type Field = {
  key: TextKey;
  label: string;
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
};

const fields: Field[] = [
  { key: "fullName", label: "Nama lengkap" },
  { key: "professionalTitle", label: "Posisi profesional" },
  { key: "email", label: "Email", inputMode: "email" },
  { key: "phone", label: "Nomor telepon", inputMode: "tel" },
  { key: "location", label: "Domisili" },
  { key: "linkedinUrl", label: "Tautan LinkedIn", inputMode: "url" },
  { key: "githubUrl", label: "Tautan GitHub", inputMode: "url" },
  { key: "portfolioUrl", label: "Tautan portofolio", inputMode: "url" },
];

export function PersonalFields({
  personal,
  onChange,
}: {
  personal: Personal;
  onChange: (fields: Partial<Personal>) => void;
}) {
  return (
    <div className="space-y-6">
      <fieldset className="grid min-w-0 gap-4">
        <legend className="mb-3 text-small font-semibold">
          Informasi pribadi
        </legend>
        <p className="text-small text-muted">
          Semua kolom boleh dikosongkan saat menyusun draf.
        </p>
        {fields.map((field) => (
          <ValidatedTextField
            key={field.key}
            id={`personal-${field.key}`}
            label={field.label}
            inputMode={field.inputMode}
            schema={personalSchema.shape[field.key]}
            savedValue={personal[field.key] ?? ""}
            onValidChange={(value) => onChange({ [field.key]: value })}
          />
        ))}
      </fieldset>
      <div className="grid min-w-0 gap-2">
        <label htmlFor="personal-summary" className="text-small font-semibold">
          Ringkasan
        </label>
        <textarea
          id="personal-summary"
          rows={4}
          className="ui-input resize-y"
          value={personal.summary ?? ""}
          onChange={(event) => onChange({ summary: event.target.value })}
        />
      </div>
    </div>
  );
}
