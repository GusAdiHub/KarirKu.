import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "../../../components/ui/button";
import { ConfirmDialog } from "../../../components/ui/confirm-dialog";
import { createCvId } from "../model/resume";

export function EntrySection<Entry extends { id: string }>({
  sectionId,
  title,
  entryLabel,
  firstField,
  entries,
  entryTitle,
  onAdd,
  onRemove,
  entryActions,
  sectionFeedback,
  children,
}: {
  sectionId: string;
  title: string;
  entryLabel: string;
  firstField: string;
  entries: Entry[];
  entryTitle: (entry: Entry) => string | undefined;
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
  entryActions?: (entry: Entry, index: number) => ReactNode;
  sectionFeedback?: ReactNode;
  children: (entry: Entry, panelId: string) => ReactNode;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const addButton = useRef<HTMLButtonElement>(null);
  const newEntry = useRef<string | null>(null);

  useEffect(() => {
    if (newEntry.current && entries.some(({ id }) => id === newEntry.current)) {
      document
        .getElementById(`${sectionId}-${newEntry.current}-${firstField}`)
        ?.focus();
      newEntry.current = null;
    }
  }, [entries, firstField, sectionId]);

  return (
    <section
      aria-labelledby={`${sectionId}-heading`}
      className="space-y-4 border-t border-border pt-6"
    >
      <h3 id={`${sectionId}-heading`} className="text-h3">
        {title}
      </h3>
      {entries.length === 0 && (
        <p className="text-small text-muted">Belum ada {entryLabel}.</p>
      )}
      <ul className="space-y-3">
        {entries.map((entry, index) => {
          const heading = entryTitle(entry)?.trim() || `${title} ${index + 1}`;
          const panelId = `${sectionId}-${entry.id}`;
          const isExpanded = expanded === entry.id;
          return (
            <li
              key={entry.id}
              className="rounded-control border border-input-border"
            >
              <Button
                variant="tertiary"
                className="w-full justify-start text-left"
                aria-expanded={isExpanded}
                aria-controls={panelId}
                onClick={() => setExpanded(isExpanded ? null : entry.id)}
              >
                {heading}
              </Button>
              {entryActions?.(entry, index)}
              <div id={panelId} hidden={!isExpanded}>
                <div className="grid min-w-0 gap-4 border-t border-border p-3">
                  {children(entry, panelId)}
                  <ConfirmDialog
                    trigger={`Hapus ${entryLabel}`}
                    title={`Hapus entri ${entryLabel}?`}
                    description={`Entri ${entryLabel} ini akan dihapus dari draf CV.`}
                    confirm="Hapus entri"
                    onConfirm={() => {
                      onRemove(entry.id);
                      addButton.current?.focus();
                    }}
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      {sectionFeedback}
      <Button
        ref={addButton}
        variant="secondary"
        onClick={() => {
          const id = createCvId();
          newEntry.current = id;
          setExpanded(id);
          onAdd(id);
        }}
      >
        Tambah {entryLabel}
      </Button>
    </section>
  );
}
