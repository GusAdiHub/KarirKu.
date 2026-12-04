import type { ReactNode } from "react";

export function Disclosure({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <details className="ui-disclosure rounded-control border border-input-border bg-surface">
      <summary className="min-h-11 cursor-pointer rounded-control px-4 py-3 text-small font-semibold hover:bg-selected">
        {label}
      </summary>
      <div className="border-t border-border px-4 py-3 text-small text-muted">
        {children}
      </div>
    </details>
  );
}
