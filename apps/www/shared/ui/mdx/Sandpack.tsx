import React from "react";
import { useTheme } from "next-themes";
import {
  SandpackCodeEditor,
  SandpackFile,
  SandpackPreview,
  SandpackProvider,
  SandpackTests,
} from "@codesandbox/sandpack-react";

import { TEMPLATES } from "~/entities/challenge/model/constants";
import { SupportedTemplates } from "~/entities/challenge/model/types";

import { useSandpackBase } from "./SandpackBase";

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

// A runnable demo for MDX content: an editor with the snippet's files, and below it the
// tests (for test templates or when a test file is active) or the rendered preview.
// Files the snippet doesn't define come from the surrounding SandpackBaseProvider.
export function Sandpack(props: SandpackProps) {
  const base = useSandpackBase();
  const template = props.template ?? base.template ?? "react";
  const { resolvedTheme } = useTheme();
  const files = readFiles(props.children);
  const visibleFiles = Object.keys(files).filter((file) => !files[file].hidden);
  const activeFile = visibleFiles.find((file) => files[file].active) ?? visibleFiles[0];
  const isTests = "mode" in TEMPLATES[template] || visibleFiles.some((file) => file.includes(".test."));

  return (
    <div className="not-prose my-2 overflow-hidden rounded border">
      <SandpackProvider
        files={{ ...TEMPLATES[template].files, ...base.filesByTemplate?.[template], ...files }}
        customSetup={template === "static" ? undefined : {}}
        template={template === "static" ? "static" : undefined}
        theme={resolvedTheme === "dark" ? "dark" : "light"}
        options={{ visibleFiles, activeFile }}
      >
        <SandpackCodeEditor showTabs={visibleFiles.length > 1} wrapContent className="max-h-96 border-b" />
        {isTests ? (
          <SandpackTests className="h-80!" verbose />
        ) : (
          <SandpackPreview className="h-60!" showOpenInCodeSandbox={false} />
        )}
      </SandpackProvider>
    </div>
  );
}
