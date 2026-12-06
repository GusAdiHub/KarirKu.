import { useState } from "react";
import { Select } from "../../../components/ui/select";
import {
  accentHexSchema,
  documentFontSizes,
  documentLineSpacings,
  documentMargins,
  documentPaperSizeSchema,
  documentPaperSizes,
  templatePreferencesSchema,
  type TemplateId,
} from "../model/design";
import type { Resume } from "../model/resume";
import type { ResumeAction } from "../store/resume-reducer";
import { resolveDocumentFont } from "../templates/document-fonts";
import {
  colorPresets,
  resolveDocumentColors,
} from "../templates/document-options";
import { templateRegistry } from "../templates/registry";
import { ValidatedTextField } from "./validated-text-field";

const numericOptions = [
  {
    key: "fontSize",
    label: "Ukuran teks",
    values: documentFontSizes,
    unit: " pt",
  },
  { key: "margins", label: "Margin", values: documentMargins, unit: " mm" },
  {
    key: "lineSpacing",
    label: "Spasi baris",
    values: documentLineSpacings,
    unit: "",
  },
] as const;

export function DocumentSettings({
  design,
  templateId,
  dispatch,
}: {
  design: Resume["design"];
  templateId: TemplateId;
  dispatch: (action: ResumeAction) => void;
}) {
  const [hexRevision, setHexRevision] = useState(0);
  const template = templateRegistry[templateId];
  const preferences =
    design.preferences[templateId] ?? templatePreferencesSchema.parse({});
  const colors = resolveDocumentColors(templateId, preferences.accentColor);
  function update(
    style: Extract<ResumeAction, { type: "updateDocumentStyle" }>["style"],
  ) {
    dispatch({
      type: "updateDocumentStyle",
      forTemplate: templateId,
      style,
      updatedAt: new Date().toISOString(),
    });
  }
  function selectAccent(accentColor?: string) {
    update({ accentColor });
    setHexRevision((revision) => revision + 1);
  }
  const accent = preferences.accentColor?.toUpperCase();
  const selectedPreset = colorPresets.find(
    ({ color }) => color === accent,
  )?.color;

  return (
    <section aria-labelledby="document-settings-heading" className="space-y-4">
      <h3 id="document-settings-heading" className="text-h3">
        Pengaturan dokumen
      </h3>
      <label className="grid gap-2 text-small font-semibold">
        Ukuran kertas
        <Select
          value={design.paperSize}
          onChange={(event) => {
            const size = documentPaperSizeSchema.safeParse(event.target.value);
            if (size.success) {
              dispatch({
                type: "setPaperSize",
                paperSize: size.data,
                updatedAt: new Date().toISOString(),
              });
            }
          }}
        >
          {documentPaperSizeSchema.options.map((size) => {
            const [width, height] = documentPaperSizes[size];
            return (
              <option key={size} value={size}>
                {size} ({width.toLocaleString("id-ID")} ×{" "}
                {height.toLocaleString("id-ID")} mm)
              </option>
            );
          })}
        </Select>
      </label>
      <label className="grid gap-2 text-small font-semibold">
        Font dokumen
        <Select
          value={resolveDocumentFont(templateId, preferences.fontFamily).family}
          onChange={(event) => {
            const fontFamily = template.fonts.find(
              (font) => font === event.target.value,
            );
            if (fontFamily) update({ fontFamily });
          }}
        >
          {template.fonts.map((font) => (
            <option key={font}>{font}</option>
          ))}
        </Select>
      </label>
      {numericOptions.map(({ key, label, values, unit }) => (
        <label key={key} className="grid gap-2 text-small font-semibold">
          {label}
          <Select
            value={preferences[key]}
            onChange={(event) => {
              const selected = values.find(
                (value) => String(value) === event.target.value,
              );
              if (selected !== undefined) update({ [key]: selected });
            }}
          >
            {values.map((value) => (
              <option key={value} value={value}>
                {value.toLocaleString("id-ID")}
                {unit}
              </option>
            ))}
          </Select>
        </label>
      ))}
      {template.accent ? (
        <fieldset className="min-w-0 space-y-3 border-t border-border pt-3">
          <legend className="text-small font-semibold">Warna dokumen</legend>
          <label className="grid gap-2 text-small font-semibold">
            Preset warna
            <Select
              value={accent ? (selectedPreset ?? "custom") : ""}
              onChange={(event) =>
                selectAccent(event.target.value || undefined)
              }
            >
              <option value="">Bawaan template</option>
              {colorPresets.map(({ name, color }) => (
                <option key={color} value={color}>
                  {name}
                </option>
              ))}
              {accent && !selectedPreset && (
                <option value="custom" disabled>
                  Warna khusus
                </option>
              )}
            </Select>
          </label>
          <label className="flex items-center gap-3 text-small font-semibold">
            <input
              type="color"
              value={colors.accent}
              className="min-h-11 min-w-11"
              onChange={(event) => selectAccent(event.target.value)}
            />
            Pemilih warna aksen
          </label>
          <ValidatedTextField
            key={hexRevision}
            id="document-accent-hex"
            label="Warna HEX"
            schema={accentHexSchema}
            savedValue={colors.accent}
            onValidChange={(value) => update({ accentColor: value })}
          />
          {colors.heading !== colors.accent && (
            <p className="text-small text-muted">
              Judul memakai teks gelap agar kontras pada latar putih.
            </p>
          )}
        </fieldset>
      ) : (
        <p className="text-small text-muted">
          {template.name} menggunakan warna hitam putih.
        </p>
      )}
    </section>
  );
}
