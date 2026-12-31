import { useTheme } from "next-themes";
import React, { useMemo, useState } from "react";
import {
  SandpackCodeEditor,
  SandpackFile,
  SandpackPreview,
  SandpackProvider,
  SandpackTests,
  useSandpack,
} from "@codesandbox/sandpack-react";

import { cn } from "~/utils/helpers";
import { Button } from "~/components/ui";
import { TEMPLATES } from "~/entities/challenge/model/constants";
import { SupportedTemplates } from "~/entities/challenge/model/types";

import { usePreviousStepFiles } from "./Steps";
import { useSandpackBase } from "./SandpackBase";
import { highlightChangedLines } from "./changedLines";

type Specs = Parameters<NonNullable<React.ComponentProps<typeof SandpackTests>["onComplete"]>>[0];
type Describe = Specs[string];
type TestResult = { name: string; passed: boolean };

type SandpackProps = {
  template?: SupportedTemplates;
  children: React.ReactNode;
};

// Reads the code fences inside <Sandpack> into files. The fence meta names the file and can add
// `hidden`, `active` or `readOnly`, for example ```jsx Stopwatch.jsx active
function readFiles(children: React.ReactNode) {
  return React.Children.toArray(children).reduce((result: Record<string, SandpackFile>, snippet) => {
    if (!React.isValidElement(snippet)) return result;

    const code = (snippet.props as { children: React.ReactElement<Record<string, any>> }).children.props;
    const [name, ...params] = (code.meta ?? "").split(" ");

    if (!name) throw new Error(`Code block in <Sandpack> is missing a filename: ${code.children}`);

    const filePath = "/" + name;

    if (result[filePath]) throw new Error(`File ${filePath} is defined more than once in one <Sandpack>`);

    result[filePath] = {
      code: code.children,
      hidden: params.includes("hidden"),
      active: params.includes("active"),
      readOnly: params.includes("readOnly"),
    };

    return result;
  }, {});
}

function collectTests(describe: Describe, results: TestResult[] = []) {
  Object.values(describe.tests).forEach((test) => results.push({ name: test.name, passed: test.status === "pass" }));
  Object.values(describe.describes).forEach((child) => collectTests(child as Describe, results));

  return results;
}

// Runs the tests in a hidden runner and lists them in plain words: a reader sees which pass,
// without the runner's stack traces and controls.
function TestResults() {
  const [specs, setSpecs] = useState<Specs | null>(null);
  const tests = specs ? Object.values(specs).flatMap((spec) => collectTests(spec)) : [];
  const error = specs && Object.values(specs).find((spec) => spec.error)?.error;
  const passed = tests.filter((test) => test.passed).length;

  return (
    <div className="px-3 py-2 text-sm" role="status">
      <div className="hidden">
        {/* SandpackTests reports while it renders, so defer the state update past that render */}
        <SandpackTests onComplete={(next) => queueMicrotask(() => setSpecs(next))} />
      </div>
      {!specs && <p className="text-muted-foreground">Running the tests…</p>}
      {error && <p>The code doesn&apos;t run yet: {error.message}</p>}
      {specs && !error && (
        <>
          <p className="font-medium">
            {passed} of {tests.length} tests pass
          </p>
          <ul className="mt-1 flex flex-col gap-0.5">
            {tests.map((test, index) => (
              <li key={index} className={cn("flex gap-2", !test.passed && "text-muted-foreground")}>
                <span aria-hidden className={cn("w-3 shrink-0", test.passed && "text-primary")}>
                  {test.passed ? "✓" : "○"}
                </span>
                <span>
                  {test.name}
                  <span className="sr-only">{test.passed ? ", passes" : ", not passing yet"}</span>
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

function CopyToEditorButton(props: { files: string[] }) {
  const { copyToEditor, wouldOverwriteOwnCode } = useSandpackBase();
  const { sandpack } = useSandpack();
  const [state, setState] = useState<"idle" | "confirm" | "copied">("idle");

  if (!copyToEditor) return null;

  const copy = () => {
    copyToEditor(Object.fromEntries(props.files.map((file) => [file, sandpack.files[file].code])));
    setState("copied");
    setTimeout(() => setState("idle"), 2000);
  };

  // copying can't be undone, so ask first when it would replace code the reader wrote
  const onCopy = () => (wouldOverwriteOwnCode?.(props.files) ? setState("confirm") : copy());

  if (state === "confirm") {
    return (
      <span className="flex items-center gap-1">
        <span>Replace the code you wrote?</span>
        <Button variant="ghost" size="xs" onPress={copy}>
          Replace
        </Button>
        <Button variant="ghost" size="xs" onPress={() => setState("idle")}>
          Cancel
        </Button>
      </span>
    );
  }

  return (
    <Button variant="ghost" size="xs" onPress={onCopy}>
      {state === "copied" ? "Copied to your editor" : "Copy to my editor"}
    </Button>
  );
}

// A runnable example for MDX content: an editor with the snippet's files, and below it the test
// results (for test templates or when a test file is shown) or the rendered preview.
// Files the snippet doesn't define come from the surrounding SandpackBaseProvider.
export function Sandpack(props: SandpackProps) {
  const base = useSandpackBase();
  const template = props.template ?? base.template ?? "react";
  const { resolvedTheme } = useTheme();
  const files = readFiles(props.children);
  const visibleFiles = Object.keys(files).filter((file) => !files[file].hidden);
  const activeFile = visibleFiles.find((file) => files[file].active) ?? visibleFiles[0];
  const isTests = "mode" in TEMPLATES[template] || visibleFiles.some((file) => file.includes(".test."));
  const previous = usePreviousStepFiles(Object.fromEntries(visibleFiles.map((file) => [file, files[file].code])));
  const previousCode = previous?.[activeFile];
  const extensions = useMemo(
    () => (previousCode === undefined ? [] : [highlightChangedLines(previousCode)]),
    [previousCode],
  );

  return (
    <div className="not-prose my-2 overflow-hidden rounded border">
      <SandpackProvider
        files={{ ...TEMPLATES[template].files, ...base.filesByTemplate?.[template], ...files }}
        customSetup={template === "static" ? undefined : {}}
        template={template === "static" ? "static" : undefined}
        theme={resolvedTheme === "dark" ? "dark" : "light"}
        options={{ visibleFiles, activeFile, initMode: "immediate" }}
      >
        <div className="bg-muted/50 flex items-center gap-2 border-b px-3 py-1 text-xs">
          <span className="font-medium">Example</span>
          <span className="text-muted-foreground">
            {previousCode === undefined ? "you can edit it" : "highlighted lines are new in this step"}
          </span>
          <span className="ms-auto">
            {base.editorTemplate === template && <CopyToEditorButton files={visibleFiles} />}
          </span>
        </div>
        <SandpackCodeEditor
          showTabs={visibleFiles.length > 1}
          wrapContent
          extensions={extensions}
          className="max-h-80 border-b"
        />
        {isTests ? <TestResults /> : <SandpackPreview className="h-48!" showOpenInCodeSandbox={false} />}
      </SandpackProvider>
    </div>
  );
}
