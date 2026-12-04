"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

import { REPO } from "~/shared/config/paths";
import { track } from "~/shared/lib/analytics";
import { Badge, Button, Icon } from "~/components/ui";
import { DEFAULT_LOCALE } from "~/shared/config/locale";
import { useChallenges } from "~/entities/challenge/context/ChallengeProvider";
import {
  Command,
  CommandDialog,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "~/components/ui/command";

export function Spotlight() {
  const router = useRouter();
  const { challenges: items } = useChallenges();
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
        return;
      }

      const target = e.target as HTMLElement | null;
      const isTyping = target?.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target?.tagName ?? "");

      if (e.key === "/" && !isTyping && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setOpen(true);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const sortedItems = React.useMemo(() => {
    return [...items].sort((a, b) => {
      if (a.info[DEFAULT_LOCALE]?.tags?.includes("blind75")) {
        return 1;
      }
      if (b.info[DEFAULT_LOCALE]?.tags?.includes("blind75")) {
        return -1;
      }
      return 0;
    });
  }, [items]);

  return (
    <>
      <Button
        variant="secondary"
        size="sm"
        className="shadow-input ring-border active:shadow-input active:bg-accent hidden border-none ring-1 md:flex"
        onPress={() => setOpen(true)}
      >
        <span className="text-muted-foreground hidden font-mono text-xs lg:inline-flex">search</span>
        <kbd className="border-border bg-muted pointer-events-none ml-8 h-4 select-none items-center gap-1 rounded-sm px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
          /
        </kbd>
      </Button>
      <Command>
        <CommandDialog isOpen={open} onOpenChange={setOpen}>
          <CommandInput placeholder="Search Challenges..." autoFocus />
          <CommandList emptyMessage="No results found.">
            <CommandGroup heading="Links">
              <CommandItem
                id="home"
                textValue="Home"
                onAction={() => {
                  router.push("/");
                  setOpen(false);
                }}
              >
                <Icon name="home" />
                <span>Home</span>
              </CommandItem>
              <CommandItem
                id="challenges"
                textValue="Challenges"
                onAction={() => {
                  router.push("/challenges");
                  setOpen(false);
                }}
              >
                <Icon name="challenge" />
                <span>Challenges</span>
              </CommandItem>
              <CommandItem
                id="blog"
                textValue="Blog"
                onAction={() => {
                  router.push("/blog");
                  setOpen(false);
                }}
              >
                <Icon name="blog" />
                <span>Blog</span>
              </CommandItem>
              <CommandItem
                id="github"
                textValue="Github"
                onAction={() => {
                  window.open(REPO, "_blank")?.focus();
                  setOpen(false);
                }}
              >
                <Icon name="github" />
                <span>Github</span>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Challenges">
              {sortedItems.map((item) => (
                <CommandItem
                  id={item.path}
                  className="flex items-center justify-between gap-2"
                  key={item.path}
                  textValue={item.info[DEFAULT_LOCALE]?.title}
                  onAction={() => {
                    track("Search Result Selected", {
                      challenge_id: item.no,
                      challenge_path: item.path,
                      challenge_title: item.info[DEFAULT_LOCALE]?.title,
                    });
                    router.push(`/challenges/${item.path}`);
                    setOpen(false);
                  }}
                >
                  <span>{item.info[DEFAULT_LOCALE]?.title}</span>
                  <Badge variant={item.difficulty}>{item.difficulty}</Badge>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </CommandDialog>
      </Command>
    </>
  );
}
