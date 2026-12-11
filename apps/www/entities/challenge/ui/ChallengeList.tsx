"use client";

import type { ChallengeListItemProps } from "~/entities/challenge/ui/ChallengeListItem";

import { cn } from "~/utils/helpers";
import { ChallengeListItem } from "~/entities/challenge/ui/ChallengeListItem";
import { ChallengeList as ChallengeListType } from "~/entities/challenge/model/types";
import { useListKeyboardNavigation } from "~/entities/challenge/hooks/useListKeyboardNavigation";

type ChallengeListProps = {
  showTypeIcon?: boolean;
  challenges: ChallengeListType;
  variant?: ChallengeListItemProps["variant"];
};

export function ChallengeList(props: ChallengeListProps) {
  const { challenges, showTypeIcon, variant = "default" } = props;
  useListKeyboardNavigation(variant === "default");

  if (challenges.length === 0) {
    return (
      <div className={cn("flex flex-col justify-center gap-2 py-20 text-center")}>
        <p className="text-lg font-semibold">No challenges found</p>
        <p className="text-muted-foreground text-sm">Remove a filter or try another search.</p>
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div className="flex flex-col gap-2">
        {challenges.map((challenge) => (
          <ChallengeListItem variant={variant} key={challenge.path} challenge={challenge} />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <div role="list" className="divide-border flex flex-col divide-y divide-dashed">
        {challenges.map((challenge) => (
          <ChallengeListItem variant={variant} key={challenge.path} challenge={challenge} showTypeIcon={showTypeIcon} />
        ))}
      </div>
      <p className="text-muted-foreground mt-3 hidden font-mono text-[11px] md:block">
        j/k to move · enter to open · / to search
      </p>
    </div>
  );
}
