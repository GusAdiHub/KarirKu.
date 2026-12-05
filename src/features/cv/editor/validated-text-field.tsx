import { useContext, useEffect, useState, type ComponentProps } from "react";
import type { ZodType } from "zod";
import { TextField } from "../../../components/ui/text-field";
import { EditorValidationContext } from "./validation-context";

type Props = Pick<
  ComponentProps<typeof TextField>,
  "id" | "label" | "hint" | "inputMode"
> & {
  schema: ZodType<string | undefined>;
  savedValue: string;
  datePicker?: boolean;
  onValidChange: (value: string) => void;
};

export function ValidatedTextField({
  schema,
  savedValue,
  onValidChange,
  datePicker = false,
  id,
  ...props
}: Props) {
  const [input, setInput] = useState<string | null>(null);
  const validation = input === null ? null : schema.safeParse(input);
  const error = validation?.error?.issues[0]?.message;
  const report = useContext(EditorValidationContext);
  const invalid = Boolean(error);

  useEffect(() => {
    if (!report || !invalid) return;
    report(id, true);
    return () => report(id, false);
  }, [id, invalid, report]);

  return (
    <TextField
      {...props}
      id={id}
      autoComplete="off"
      value={input ?? savedValue}
      inputAside={
        datePicker && (
          <input
            type="date"
            aria-label={`Kalender ${props.label.toLowerCase()}`}
            className="ui-input w-32 shrink-0 px-2 text-small"
            min="0001-01-01"
            max="9999-12-31"
            value={savedValue.length === 10 ? savedValue : ""}
            onChange={(event) => {
              const date = event.currentTarget;
              if (
                !date.validity.valid ||
                (!date.value && savedValue.length !== 10)
              )
                return;
              setInput(null);
              onValidChange(date.value);
            }}
          />
        )
      }
      error={error ? `${error} Perubahan ini belum disimpan.` : undefined}
      onChange={(event) => {
        const value = event.target.value;
        setInput(value);
        const result = schema.safeParse(value);
        if (result.success && (result.data ?? "") !== savedValue) {
          onValidChange(result.data ?? "");
        }
      }}
      onBlur={() => {
        if (!error) setInput(null);
      }}
    />
  );
}
