import {
  availableTemplateIds,
  templateRegistry,
  type AvailableTemplateId,
} from "../templates/registry";

const descriptions: Record<AvailableTemplateId, string> = {
  "ats-classic": "Format formal dengan pengalaman kerja di bagian awal.",
  "fresh-graduate":
    "Utamakan pendidikan dan organisasi. Pengalaman kerja opsional.",
  "minimal-professional":
    "Satu kolom dengan judul bagian beraksen warna dan jarak yang lapang.",
  executive: "Satu kolom formal dengan blok warna untuk nama dan kontak.",
  horizon: "Dua kolom dengan kontak dan keterampilan di sisi kiri.",
  studio: "Tata letak editorial dengan blok nama asimetris dan aksen warna.",
};

export function TemplateSettings({
  templateId,
  disabled,
  onChange,
}: {
  templateId: AvailableTemplateId;
  disabled: boolean;
  onChange: (templateId: AvailableTemplateId) => void;
}) {
  return (
    <fieldset disabled={disabled} className="min-w-0 space-y-3">
      <legend className="sr-only">Pilih template CV</legend>
      {availableTemplateIds.map((id) => (
        <label
          key={id}
          className="flex min-h-11 cursor-pointer items-start gap-3 rounded-control border border-input-border p-3 has-checked:border-primary has-checked:bg-selected"
        >
          <input
            type="radio"
            name="cv-template"
            value={id}
            checked={templateId === id}
            aria-labelledby={`${id}-label`}
            aria-describedby={`${id}-description`}
            className="mt-1 size-4 shrink-0 accent-primary"
            onChange={() => onChange(id)}
          />
          <span className="grid gap-1 text-small">
            <span id={`${id}-label`} className="font-semibold">
              {templateRegistry[id].name}
            </span>
            <span id={`${id}-description`} className="text-muted">
              {descriptions[id]}
            </span>
          </span>
        </label>
      ))}
    </fieldset>
  );
}
