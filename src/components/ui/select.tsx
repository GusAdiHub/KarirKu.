import type { ComponentPropsWithRef } from "react";

export function Select({
  className = "",
  ...props
}: ComponentPropsWithRef<"select">) {
  return (
    <span className="ui-select">
      <select {...props} className={`ui-input ${className}`} />
    </span>
  );
}
