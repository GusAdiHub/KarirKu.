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
  onValidChange: (value: string) => void;
};

export function ValidatedTextField({
  schema,
  savedValue,
  onValidChange,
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
