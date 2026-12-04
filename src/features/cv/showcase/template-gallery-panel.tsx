"use client";

import { useId, useState } from "react";
import { TemplateCard } from "./template-card";
import { templateCategories, templateExamples } from "./template-gallery";

const filters = [
  ["all", "Semua"],
  ...Object.entries(templateCategories),
] as const;

export function TemplateGalleryPanel() {
  const group = useId();
  const [category, setCategory] = useState("all");
  const visible = templateExamples.filter(
    (example) => category === "all" || example.category === category,
  );

  return (
    <>
      <fieldset className="flex flex-wrap gap-2">
        <legend className="sr-only">Kategori template</legend>
        {filters.map(([value, label]) => (
          <label
            key={value}
            className="ui-button cursor-pointer border-input-border bg-surface text-ink hover:bg-selected has-checked:border-primary has-checked:bg-selected has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary"
          >
            <input
              type="radio"
              name={group}
              className="sr-only"
              checked={category === value}
              onChange={() => setCategory(value)}
            />
            {label}
          </label>
        ))}
      </fieldset>
      <ul
        aria-label="Daftar template"
        className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visible.map((example) => (
          <li key={example.id}>
            <TemplateCard example={example} />
          </li>
        ))}
      </ul>
    </>
  );
}
