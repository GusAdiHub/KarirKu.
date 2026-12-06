import {
  resumeDesignSchema,
  templatePreferencesSchema,
  type DocumentPaperSize,
  type SectionId,
  type TemplateId,
  type TemplatePreferences,
} from "../model/design";
import { collections, resumeSchema, type Resume } from "../model/resume";

type Collection = (typeof collections)[number];
type EntryFields<K extends Collection> = Partial<Omit<Resume[K][number], "id">>;

// Setiap koleksi hanya menerima kolom milik jenis entri tersebut.
type EntryEdit = {
  [K in Collection]:
    | {
        type: "addEntry";
        collection: K;
        entry: EntryFields<K> & { id: string };
      }
    | {
        type: "updateEntry";
        collection: K;
        id: string;
        fields: EntryFields<K> & { id?: never };
      };
}[Collection];

export type ResumeAction = { updatedAt: string } & (
  | EntryEdit
  | { type: "removeEntry"; collection: Collection; id: string }
  | { type: "moveEntry"; collection: Collection; id: string; toIndex: number }
  | { type: "setTitle"; title: string }
  | { type: "updatePersonal"; fields: Partial<Resume["personal"]> }
  | { type: "selectTemplate"; templateId: TemplateId }
  | { type: "setPaperSize"; paperSize: DocumentPaperSize }
  | { type: "setPhotoReference"; photoRef?: string }
  | {
      type: "updateDocumentStyle";
      forTemplate: TemplateId;
      style: Partial<
        Pick<
          TemplatePreferences,
          | "fontSize"
          | "margins"
          | "lineSpacing"
          | "accentColor"
          | "fontFamily"
          | "photoVisible"
          | "pdfVersion"
        >
      >;
    }
  | {
      type: "setSectionOrder";
      order: readonly SectionId[];
      forTemplate?: TemplateId;
    }
  | {
      type: "setSectionVisibility";
      section: SectionId;
      visible: boolean;
      forTemplate?: TemplateId;
    }
);

export function resumeReducer(resume: Resume, action: ResumeAction): Resume {
  function commit(changes: Partial<Resume>): Resume {
    return {
      ...resume,
      ...changes,
      updatedAt: resumeSchema.shape.updatedAt.parse(action.updatedAt),
    };
  }

  const { templateId, preferences } = resume.design;
  function updatePreferences(
    target: TemplateId,
    changes: Partial<TemplatePreferences>,
  ): Resume {
    const updated = templatePreferencesSchema.parse({
      ...preferences[target],
      ...changes,
    });
    return commit({
      design: {
        ...resume.design,
        preferences: { ...preferences, [target]: updated },
      },
    });
  }

  switch (action.type) {
    case "setTitle":
      if (action.title === resume.title) return resume;
      return commit({ title: resumeSchema.shape.title.parse(action.title) });
    case "updatePersonal":
      return commit({
        personal: resumeSchema.shape.personal.parse({
          ...resume.personal,
          ...action.fields,
        }),
      });
    case "addEntry": {
      const { collection, entry } = action;
      const parsed = resumeSchema.shape[collection]
        .unwrap()
        .element.parse(entry);
      if (
        collections.some((key) =>
          resume[key].some(({ id }) => id === parsed.id),
        )
      ) {
        throw new Error("ID entri sudah digunakan.");
      }
      return commit({ [collection]: [...resume[collection], parsed] });
    }
    case "updateEntry":
    case "removeEntry":
    case "moveEntry": {
      const { collection, id } = action;
      const entries = resume[collection];
      const index = entries.findIndex((entry) => entry.id === id);
      if (index === -1) return resume;

      const updated = [...entries];
      if (action.type === "updateEntry") {
        updated[index] = resumeSchema.shape[collection].unwrap().element.parse({
          ...entries[index],
          ...action.fields,
          id,
        });
      } else if (action.type === "removeEntry") {
        updated.splice(index, 1);
      } else {
        const { toIndex } = action;
        if (
          !Number.isInteger(toIndex) ||
          toIndex < 0 ||
          toIndex >= entries.length ||
          toIndex === index
        ) {
          return resume;
        }
        updated.splice(index, 1);
        updated.splice(toIndex, 0, entries[index]);
      }
      return commit({ [collection]: updated });
    }
    case "selectTemplate":
      if (action.templateId === templateId) return resume;
      return commit({
        design: {
          ...resume.design,
          templateId: resumeDesignSchema.shape.templateId.parse(
            action.templateId,
          ),
        },
      });
    case "setPaperSize":
      if (action.paperSize === resume.design.paperSize) return resume;
      return commit({
        design: {
          ...resume.design,
          paperSize: resumeDesignSchema.shape.paperSize.parse(action.paperSize),
        },
      });
    case "updateDocumentStyle":
      return updatePreferences(action.forTemplate, action.style);
    case "setPhotoReference":
      if (action.photoRef === resume.photoRef) return resume;
      return commit({
        photoRef: resumeSchema.shape.photoRef.parse(action.photoRef),
      });
    case "setSectionOrder": {
      const target = action.forTemplate ?? templateId;
      const previous = preferences[target]?.sectionOrder;
      if (
        previous?.length === action.order.length &&
        previous.every((id, i) => id === action.order[i])
      ) {
        return resume;
      }
      return updatePreferences(target, { sectionOrder: [...action.order] });
    }
    case "setSectionVisibility": {
      const target = action.forTemplate ?? templateId;
      const hidden = preferences[target]?.hiddenSections ?? [];
      const wasVisible = !hidden.includes(action.section);
      if (wasVisible === action.visible) return resume;
      return updatePreferences(target, {
        hiddenSections: action.visible
          ? hidden.filter((id) => id !== action.section)
          : [...hidden, action.section],
      });
    }
  }
}
