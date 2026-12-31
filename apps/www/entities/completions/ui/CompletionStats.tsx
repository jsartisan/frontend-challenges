"use client";

import { ChallengeSlim } from "~/entities/challenge/model/types";
import { useCompletions } from "~/entities/completions/hooks/useCompletions";

type CompletionStatsProps = {
  challenges: ChallengeSlim[];
};

export default function CompletionStats(props: CompletionStatsProps) {
  const { completions } = useCompletions();
  const { challenges } = props;
  const completionsByCategory = challenges.filter((challenge) => completions.includes(challenge.no));

  return (
    <p className="text-muted-foreground shrink-0 text-sm tabular-nums sm:pt-3">
      <span className="text-foreground font-semibold">{completionsByCategory.length}</span> / {challenges.length} solved
    </p>
  );
}
