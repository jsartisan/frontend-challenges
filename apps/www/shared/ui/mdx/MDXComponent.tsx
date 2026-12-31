import React, { useMemo } from "react";
import { getMDXComponent } from "mdx-bundler/client";

import { cn } from "~/utils/helpers";

import { components } from "./components";
import { SandpackStyles } from "./SandpackStyles";

type MDXComponentProps = {
  code: string;
  className?: string;
};

function MDXComponent(props: MDXComponentProps) {
  // A new component on every render would remount the content and drop its state, such as revealed steps.
  const Comp = useMemo(() => getMDXComponent(props.code), [props.code]);

  return (
    <div className={cn("flex flex-col gap-2", props.className)}>
      <SandpackStyles />
      <Comp components={components} />
    </div>
  );
}

export { MDXComponent };
