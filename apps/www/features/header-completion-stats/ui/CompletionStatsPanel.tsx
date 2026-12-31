"use client";

import React, { CSSProperties } from "react";

import { cn } from "~/utils/helpers";
import { Dialog } from "~/components/ui/dialog";
import { useCompletions } from "~/entities/completions/hooks/useCompletions";
import { useChallenges } from "~/entities/challenge/context/ChallengeProvider";
import { useCompletionStats } from "~/features/header-completion-stats/hooks/useCompletionStats";

export default function CompletionStatsPanel() {
  const { completions } = useCompletions();
  const { challenges } = useChallenges();
  const { stats } = useCompletionStats({ challenges });

  return (
    <Dialog className="p-0">
      <div className="flex flex-col gap-4 p-3">
        <div className="text-muted-foreground box-trim flex items-center text-lg font-bold">Completions</div>
        <div className="flex flex-col gap-3">
          <div className="flex items-end gap-1">
            <div className="box-trim flex items-center text-3xl font-bold tabular-nums">{completions.length}</div>
            <div className="text-muted-foreground/60 box-trim flex items-center">/</div>
            <div className="text-muted-foreground/60 box-trim flex items-center">{challenges.length}</div>
          </div>
          <div className="text-muted-foreground box-trim flex items-center">Challenges Solved</div>
        </div>

        <div className="flex gap-2">
          {Object.keys(stats).map((difficulty) => {
            const { percentage } = stats[difficulty];
            const style: CSSProperties = {
              width: `${percentage}%`,
            };

            return (
              <div
                key={difficulty}
                className={cn({
                  "relative h-2 grow overflow-hidden rounded-sm": true,
                  "bg-(--color-bg-easy-subtle)": difficulty === "easy",
                  "bg-(--color-bg-medium-subtle)": difficulty === "medium",
                  "bg-(--color-bg-hard-subtle)": difficulty === "hard",
                  "bg-(--color-bg-extreme-subtle)": difficulty === "extreme",
                })}
              >
                <div
                  className={cn({
                    "h-full": true,
                    "bg-(--color-bg-easy)": difficulty === "easy",
                    "bg-(--color-bg-medium)": difficulty === "medium",
                    "bg-(--color-bg-hard)": difficulty === "hard",
                    "bg-(--color-bg-extreme)": difficulty === "extreme",
                  })}
                  style={style}
                ></div>
              </div>
            );
          })}
        </div>
      </div>
    </Dialog>
  );
}
