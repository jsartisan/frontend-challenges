import { createContext, useContext } from "react";

import { CodeFile, SupportedTemplates } from "~/entities/challenge/model/types";

type SandpackBase = {
  template?: SupportedTemplates;
  // files every demo starts from, per template, such as a challenge's App.jsx and tests
  filesByTemplate?: Partial<Record<SupportedTemplates, Record<string, CodeFile>>>;
  // puts a demo's code into the reader's own editor; only offered for demos in `editorTemplate`
  copyToEditor?: (files: Record<string, string>) => void;
  // whether copying these files would overwrite code the reader wrote (anything other than the starter code)
  wouldOverwriteOwnCode?: (files: string[]) => boolean;
  editorTemplate?: SupportedTemplates;
};

const SandpackBaseContext = createContext<SandpackBase>({});

export const SandpackBaseProvider = SandpackBaseContext.Provider;

export function useSandpackBase() {
  return useContext(SandpackBaseContext);
}
