"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

import { REPO } from "~/shared/config/paths";
import { Badge, Icon } from "~/components/ui";
import { track } from "~/shared/lib/analytics";
import { DEFAULT_LOCALE } from "~/shared/config/locale";
import { useChallenges } from "~/entities/challenge/context/ChallengeProvider";
import {
  CommandDialog,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "~/components/ui/command";

type SpotlightDialogProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

export function SpotlightDialog(props: SpotlightDialogProps) {
  const { isOpen, onOpenChange: setOpen } = props;
  const router = useRouter();
  const { challenges: items } = useChallenges();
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
      <CommandDialog isOpen={isOpen} onOpenChange={setOpen}>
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
    </>
  );
}
