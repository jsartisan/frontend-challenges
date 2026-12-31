"use client";

import * as React from "react";
import dynamic from "next/dynamic";

import { Button } from "~/components/ui";

// The dialog holds every challenge title, so it loads after the page. The trigger
// button renders on the server at its final size, so the header never shifts.
const SpotlightDialog = dynamic(() => import("~/widgets/SpotlightDialog").then((mod) => mod.SpotlightDialog), {
  ssr: false,
});

export function Spotlight() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  return (
    <>
      <Button
        variant="secondary"
        size="sm"
        className="shadow-input ring-border active:shadow-input active:bg-accent hidden border-none ring-1 md:flex"
        onPress={() => setOpen(true)}
      >
        <span className="text-foreground hidden text-sm lg:inline-flex">Search...</span>
        <kbd className="border-border bg-muted pointer-events-none ml-8 h-4 select-none items-center gap-1 rounded-sm px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>
      <SpotlightDialog isOpen={open} onOpenChange={setOpen} />
    </>
  );
}
