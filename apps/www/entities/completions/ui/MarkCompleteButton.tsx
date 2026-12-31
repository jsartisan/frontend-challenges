"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { cn } from "~/utils/helpers";
import { track } from "~/shared/lib/analytics";
import { Button, Icon } from "~/components/ui";
import { Tooltip, TooltipTrigger } from "~/components/ui/tooltip";
import { useCompletions } from "~/entities/completions/hooks/useCompletions";
import { deleteCompletion } from "~/entities/completions/api/deleteCompletions";
import { createCompletion } from "~/entities/completions/api/createCompletions";
import { type Challenge, type SupportedTemplates } from "~/entities/challenge/model/types";
import { getChallengeAnalyticsProperties } from "~/entities/challenge/lib/getChallengeAnalyticsProperties";

type ShareSolutionProps = {
  challenge: Challenge;
  template?: SupportedTemplates;
};

export function MarkCompleteButton(props: ShareSolutionProps) {
  const { challenge } = props;
  const queryClient = useQueryClient();
  const { completions, isLoading: isCompletionsLoading } = useCompletions();
  const isCompleted = completions.includes(challenge.no);

  const mutation = useMutation({
    mutationFn: isCompleted ? deleteCompletion : createCompletion,
    onSuccess: () => {
      track(isCompleted ? "Challenge Uncompleted" : "Challenge Completed", getChallengeAnalyticsProperties(challenge));
      queryClient.invalidateQueries({ queryKey: ["completions"] });
    },
  });

  const onClick = () => {
    if (mutation.isPending) return;
    mutation.mutate({ challenge_id: challenge.no });
  };

  return (
    <TooltipTrigger delay={0}>
      <Button
        isPending={mutation.isPending || isCompletionsLoading}
        variant="secondary"
        onPress={onClick}
        className={cn({
          "hidden md:flex": true,
          "border-(--color-bd-positive) bg-(--color-bg-positive-subtle)": isCompleted,
          "hover:text-foreground-neutral-subtle-hover text-foreground": !isCompleted,
        })}
      >
        <Icon
          name="check-circle"
          className={cn({
            "text-(--color-fg-positive)": isCompleted,
          })}
        />
        {/* Both labels share one grid cell so the button keeps the width of the longer one when it toggles. */}
        <span className="grid">
          <span className={cn("col-start-1 row-start-1", isCompleted && "invisible")}>Mark as complete</span>
          <span className={cn("col-start-1 row-start-1", !isCompleted && "invisible")}>Completed</span>
        </span>
      </Button>
      <Tooltip placement="bottom">{isCompleted ? "Mark as incomplete" : "Mark as complete"}</Tooltip>
    </TooltipTrigger>
  );
}
