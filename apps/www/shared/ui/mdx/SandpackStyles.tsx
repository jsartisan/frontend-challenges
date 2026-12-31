"use client";

import { useRef } from "react";
import { useServerInsertedHTML } from "next/navigation";
import { getSandpackCssText } from "@codesandbox/sandpack-react";

// Sandpack styles itself with CSS-in-JS at runtime. Without this, server-rendered
// code blocks have no border, padding or font until the JS bundle runs, and then jump.
export function SandpackStyles() {
  const inserted = useRef("");

  useServerInsertedHTML(() => {
    const css = getSandpackCssText();
    if (css === inserted.current) return null;
    inserted.current = css;

    return <style id="sandpack" dangerouslySetInnerHTML={{ __html: css }} />;
  });

  return null;
}
