import type { ComponentPropsWithRef } from "react";

export function TextField({
  id,
  label,
  hint,
  error,
  className = "",
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
  ...props
}: ComponentPropsWithRef<"input"> & {
  id: string;
  label: string;
  hint?: string;
  error?: string;
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const description = [describedBy, hintId, errorId].filter(Boolean).join(" ");

  return (
    <div className="grid min-w-0 gap-2">
      <label className="text-small font-semibold" htmlFor={id}>
        {label}
      </label>
      <input
        {...props}
        id={id}
        className={`ui-input ${className}`}
        aria-describedby={description || undefined}
        aria-invalid={error ? true : invalid}
      />
      {hint && (
        <p id={hintId} className="text-small text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={errorId}
          role="alert"
          className="text-small font-medium text-error"
        >
          {error}
        </p>
      )}
    </div>
  );
}
