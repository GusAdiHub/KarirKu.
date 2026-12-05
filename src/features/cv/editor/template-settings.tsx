import {
  templateCategories,
  templateExamples,
} from "../showcase/template-gallery";
import type { AvailableTemplateId } from "../templates/registry";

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
      {templateExamples.map(
        ({ id, name, category, description, supportsPhoto }) => (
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
                {name}
              </span>
              <span id={`${id}-description`} className="text-muted">
                {description}
              </span>
              <span className="text-caption text-muted">
                {templateCategories[category]}
                {supportsPhoto && " · Foto opsional"}
              </span>
            </span>
          </label>
        ),
      )}
    </fieldset>
  );
}
