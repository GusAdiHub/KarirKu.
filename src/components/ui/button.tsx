import type { ComponentPropsWithRef } from "react";

const variants = {
  primary:
    "border-primary bg-primary text-surface enabled:hover:border-primary-hover enabled:hover:bg-primary-hover",
  secondary:
    "border-input-border bg-surface text-ink enabled:hover:bg-selected",
  tertiary:
    "border-transparent bg-transparent text-primary enabled:hover:bg-selected",
  danger:
    "border-error bg-error text-surface enabled:hover:bg-error-bg enabled:hover:text-error",
};

const disabledStyle =
  "disabled:cursor-not-allowed disabled:border-input-border disabled:bg-canvas disabled:text-muted";

export function Button({
  variant = "primary",
  pending = false,
  disabled,
  type = "button",
  className = "",
  ...props
}: ComponentPropsWithRef<"button"> & {
  variant?: keyof typeof variants;
  pending?: boolean;
}) {
  return (
    <button
      {...props}
      type={type}
      className={`ui-button ${variants[variant]} ${disabledStyle} ${className}`}
      disabled={disabled || pending}
      aria-busy={pending || undefined}
    />
  );
}
