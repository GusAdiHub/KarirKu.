import { createContext } from "react";

export const EditorValidationContext = createContext<
  ((field: string, invalid: boolean) => void) | null
>(null);
