"use client";

import { useEffect, useMemo, useRef } from "react";
import { useSandpack } from "@codesandbox/sandpack-react";

import { track } from "~/shared/lib/analytics";
import { MDXComponent } from "~/shared/ui/mdx/MDXComponent";
import { setLocalStorageItem } from "~/shared/lib/localStorage";
import { TEMPLATES } from "~/entities/challenge/model/templates";
import { SandpackBaseProvider } from "~/shared/ui/mdx/SandpackBase";
import { Question, SupportedTemplates } from "~/entities/challenge/model/types";

import { getChallengeAnalyticsProperties } from "../lib/getChallengeAnalyticsProperties";

type SolutionWalkthroughProps = {
  challenge: Question;
  solution: string;
  // the template open in the reader's editor
  template: SupportedTemplates;
};

// The Solution tab: the challenge's solution.md, whose <Sandpack> demos start from the challenge's own files and tests
// and can be copied into the reader's editor.
export function SolutionWalkthrough(props: SolutionWalkthroughProps) {
  const { challenge, solution, template } = props;
  // The reader's own editor; demos inside the walkthrough have their own Sandpack. It changes on every
  // edit, so read it through a ref and keep the context and content stable, or every demo would re-render.
  const { sandpack } = useSandpack();
  const editor = useRef(sandpack);
  editor.current = sandpack;

  const base = useMemo(
    () => ({
      template: Object.keys(challenge.templateFiles)[0] as SupportedTemplates,
      filesByTemplate: challenge.templateFiles,
      editorTemplate: template,
      wouldOverwriteOwnCode: (files: string[]) => {
        const starter = { ...TEMPLATES[template].files, ...challenge.templateFiles[template] };

        return files.some((file) => {
          const code = editor.current.files[file]?.code ?? "";
          return code.trim() !== "" && code.trim() !== (starter[file]?.code ?? "").trim();
        });
      },
      copyToEditor: (files: Record<string, string>) => {
        const next = { ...editor.current.files };

        Object.entries(files).forEach(([file, code]) => {
          next[file] = { ...next[file], code };
        });

        editor.current.updateFile(files);
        // saved like an edit in the editor (see File.tsx), so the copied code survives a reload
        setLocalStorageItem(`/challenges/${challenge.path}-${template}`, next);
      },
    }),
    [challenge, template],
  );
  const content = useMemo(() => <MDXComponent code={solution} />, [solution]);

  useEffect(() => {
    track("Solution Viewed", getChallengeAnalyticsProperties(challenge));
  }, [challenge]);

  return (
    <div className="h-full w-full overflow-y-auto px-5 py-4">
      <SandpackBaseProvider value={base}>{content}</SandpackBaseProvider>
    </div>
  );
}
