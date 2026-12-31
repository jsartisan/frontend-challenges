"use client";

import type { ChallengeListItemProps } from "~/entities/challenge/ui/ChallengeListItem";

import { cn } from "~/utils/helpers";
import { ChallengeListItem } from "~/entities/challenge/ui/ChallengeListItem";
import { ChallengeList as ChallengeListType } from "~/entities/challenge/model/types";

type ChallengeListProps = {
  challenges: ChallengeListType;
  variant?: ChallengeListItemProps["variant"];
};

export function ChallengeList(props: ChallengeListProps) {
  const { challenges, variant = "default" } = props;

  if (challenges.length === 0) {
    return (
      <div className={cn("flex flex-col justify-center gap-2 py-12 text-center")}>
        <p className="text-muted-foreground">No challenges match these filters.</p>
      </div>
    );
  }

  return (
    <div
      role={variant === "compact" ? undefined : "list"}
      className={cn(
        "flex flex-col",
        variant === "compact" ? "gap-2" : "border-border divide-border bg-card divide-y rounded border",
      )}
    >
      {challenges.map((challenge) => (
        <ChallengeListItem variant={variant} key={challenge.path} challenge={challenge} />
      ))}
    </div>
  );
}
