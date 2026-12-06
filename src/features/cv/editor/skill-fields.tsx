import { Select } from "../../../components/ui/select";
import { skillSchema, type Resume } from "../model/resume";
import type { ResumeAction } from "../store/resume-reducer";
import { EntrySection } from "./entry-section";
import { ValidatedTextField } from "./validated-text-field";

type Skill = Resume["skills"][number];

const categoryLabels: Record<NonNullable<Skill["category"]>, string> = {
  technical: "Teknis",
  soft: "Soft skill",
  tools: "Alat",
  languages: "Bahasa",
};

const categorySchema = skillSchema.shape.category.unwrap();

export function SkillFields({
  entries,
  dispatch,
}: {
  entries: Skill[];
  dispatch: (action: ResumeAction) => void;
}) {
  return (
    <EntrySection
      sectionId="skills"
      title="Keterampilan"
      entryLabel="keterampilan"
      firstField="name"
      entries={entries}
      entryTitle={(entry) => entry.name}
      onAdd={(id) =>
        dispatch({
          type: "addEntry",
          collection: "skills",
          entry: { id },
          updatedAt: new Date().toISOString(),
        })
      }
      onRemove={(id) =>
        dispatch({
          type: "removeEntry",
          collection: "skills",
          id,
          updatedAt: new Date().toISOString(),
        })
      }
      onMove={(id, toIndex) =>
        dispatch({
          type: "moveEntry",
          collection: "skills",
          id,
          toIndex,
          updatedAt: new Date().toISOString(),
        })
      }
    >
      {(entry, panelId) => {
        function update(fields: Partial<Omit<Skill, "id">>) {
          dispatch({
            type: "updateEntry",
            collection: "skills",
            id: entry.id,
            fields,
            updatedAt: new Date().toISOString(),
          });
        }
        return (
          <>
            <ValidatedTextField
              id={`${panelId}-name`}
              label="Nama keterampilan"
              hint="Misalnya layanan pelanggan, pembukuan, atau Bahasa Inggris."
              schema={skillSchema.shape.name}
              savedValue={entry.name ?? ""}
              onValidChange={(name) => update({ name })}
            />
            <div className="grid min-w-0 gap-2">
              <label
                htmlFor={`${panelId}-category`}
                className="text-small font-semibold"
              >
                Kategori keterampilan
              </label>
              <Select
                id={`${panelId}-category`}
                value={entry.category ?? ""}
                onChange={(event) => {
                  const value = event.target.value;
                  if (value === "") {
                    update({ category: undefined });
                    return;
                  }
                  const category = categorySchema.safeParse(value);
                  if (category.success) update({ category: category.data });
                }}
              >
                <option value="">Belum dikategorikan</option>
                {categorySchema.options.map((value) => (
                  <option key={value} value={value}>
                    {categoryLabels[value]}
                  </option>
                ))}
              </Select>
            </div>
          </>
        );
      }}
    </EntrySection>
  );
}
