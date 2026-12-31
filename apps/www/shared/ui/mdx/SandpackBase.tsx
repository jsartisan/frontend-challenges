import { createContext, useContext } from "react";

import { CodeFile, SupportedTemplates } from "~/entities/challenge/model/types";

type SandpackBase = {
  template?: SupportedTemplates;
  // files every demo starts from, per template, such as a challenge's App.jsx and tests
  filesByTemplate?: Partial<Record<SupportedTemplates, Record<string, CodeFile>>>;
};

const SandpackBaseContext = createContext<SandpackBase>({});

export const SandpackBaseProvider = SandpackBaseContext.Provider;

export function useSandpackBase() {
  return useContext(SandpackBaseContext);
}
