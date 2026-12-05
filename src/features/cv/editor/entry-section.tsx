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
  alternateAdd,
  onRemove,
  onMove,
  inlineMoveButtons = false,
  children,
}: {
  sectionId: string;
  title: string;
  entryLabel: string;
  firstField: string;
  entries: Entry[];
  entryTitle: (entry: Entry) => string | undefined;
  onAdd: (id: string) => void;
  alternateAdd?: { label: string; onAdd: (id: string) => void };
  onRemove: (id: string) => void;
  onMove?: (id: string, toIndex: number) => void;
  inlineMoveButtons?: boolean;
  children: (entry: Entry, panelId: string) => ReactNode;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const addButton = useRef<HTMLButtonElement>(null);
  const newEntry = useRef<string | null>(null);
  const focusAfterMove = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const movedButton = focusAfterMove.current;
    if (movedButton) {
      movedButton.focus({ preventScroll: true });
      movedButton.scrollIntoView({ block: "nearest" });
      focusAfterMove.current = null;
    }
    if (newEntry.current && entries.some(({ id }) => id === newEntry.current)) {
      document
        .getElementById(`${sectionId}-${newEntry.current}-${firstField}`)
        ?.focus();
      newEntry.current = null;
    }
  }, [entries, firstField, sectionId]);

  function addEntry(add: (id: string) => void) {
    const id = createCvId();
    newEntry.current = id;
    setExpanded(id);
    add(id);
  }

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
              <div
                className={inlineMoveButtons ? "flex items-center" : undefined}
              >
                <Button
                  variant="tertiary"
                  className={`${inlineMoveButtons ? "min-w-0 flex-1" : "w-full"} justify-start text-left`}
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() => setExpanded(isExpanded ? null : entry.id)}
                >
                  {heading}
                </Button>
                {onMove && entries.length > 1 && (
                  <div
                    className={
                      inlineMoveButtons
                        ? "flex shrink-0 pr-1"
                        : "flex gap-2 px-3 pb-2"
                    }
                  >
                    {([-1, 1] as const).map((direction) => {
                      const toIndex = index + direction;
                      const canMove = toIndex >= 0 && toIndex < entries.length;
                      const action = direction === -1 ? "Naikkan" : "Turunkan";
                      return (
                        <Button
                          key={direction}
                          variant="tertiary"
                          aria-label={`${action} ${heading}`}
                          aria-disabled={!canMove}
                          className={`aria-disabled:text-muted aria-disabled:hover:bg-transparent ${inlineMoveButtons ? "size-11 p-0" : ""}`}
                          onClick={(event) => {
                            if (!canMove) return;
                            focusAfterMove.current = event.currentTarget;
                            onMove(entry.id, toIndex);
                            setAnnouncement(
                              `${heading} berpindah ke urutan ${toIndex + 1} dari ${entries.length}.`,
                            );
                          }}
                        >
                          {inlineMoveButtons ? (
                            <span
                              aria-hidden="true"
                              className="text-h3 leading-none"
                            >
                              {direction === -1 ? "↑" : "↓"}
                            </span>
                          ) : direction === -1 ? (
                            "Naik"
                          ) : (
                            "Turun"
                          )}
                        </Button>
                      );
                    })}
                  </div>
                )}
              </div>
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
      {onMove && (
        <p aria-live="polite" className="sr-only">
          {announcement}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <Button
          ref={addButton}
          variant="secondary"
          onClick={() => addEntry(onAdd)}
        >
          Tambah {entryLabel}
        </Button>
        {alternateAdd && (
          <Button
            variant="secondary"
            onClick={() => addEntry(alternateAdd.onAdd)}
          >
            {alternateAdd.label}
          </Button>
        )}
      </div>
    </section>
  );
}
