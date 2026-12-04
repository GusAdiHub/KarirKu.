"use client";

import { useId, useRef } from "react";
import { Button } from "./button";

export function ConfirmDialog({
  trigger,
  title,
  description,
  confirm,
  unavailable = false,
  onConfirm,
}: {
  trigger: string;
  title: string;
  description: string;
  confirm: string;
  unavailable?: boolean;
  onConfirm: () => void;
}) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const triggerButton = useRef<HTMLButtonElement>(null);
  const cancelButton = useRef<HTMLButtonElement>(null);
  const confirmButton = useRef<HTMLButtonElement>(null);

  return (
    <>
      <Button
        variant="secondary"
        ref={triggerButton}
        aria-haspopup="dialog"
        aria-disabled={unavailable}
        className="aria-disabled:cursor-not-allowed aria-disabled:text-muted"
        onClick={() => {
          if (unavailable || !dialog.current) return;
          dialog.current.returnValue = "";
          dialog.current.showModal();
        }}
      >
        {trigger}
      </Button>
      <dialog
        ref={dialog}
        className="ui-dialog"
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-description`}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const first = cancelButton.current;
          const last = confirmButton.current;
          const end = event.shiftKey ? first : last;
          if (event.target === end) {
            event.preventDefault();
            (event.shiftKey ? last : first)?.focus();
          }
        }}
        onClose={(event) => {
          triggerButton.current?.focus();
          if (event.currentTarget.returnValue === "confirm") onConfirm();
        }}
      >
        <h2 id={`${id}-title`} className="text-h3">
          {title}
        </h2>
        <p id={`${id}-description`} className="mt-2 text-muted">
          {description}
        </p>
        <form method="dialog" className="mt-6 flex flex-wrap justify-end gap-2">
          <Button
            ref={cancelButton}
            variant="secondary"
            type="submit"
            value="cancel"
          >
            Batal
          </Button>
          <Button
            ref={confirmButton}
            variant="danger"
            type="submit"
            value="confirm"
          >
            {confirm}
          </Button>
        </form>
      </dialog>
    </>
  );
}
