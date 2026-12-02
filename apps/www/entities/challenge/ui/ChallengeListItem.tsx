import { useMutation, useQueryClient } from "@tanstack/react-query";

import { Card } from "~/components/ui/card";
import { Link } from "~/components/ui/link";
import { Icon, IconProps } from "~/components/ui/icon";
import { IconButton } from "~/components/ui/icon-button";
import { Badge, BadgeProps } from "~/components/ui/badge";
import { ChallengeSlim } from "~/entities/challenge/model/types";
import { Tooltip, TooltipTrigger } from "~/components/ui/tooltip";
import { DifficultyMeter } from "~/entities/challenge/ui/DifficultyMeter";
import { useCompletions } from "~/entities/completions/hooks/useCompletions";
import { createCompletion } from "~/entities/completions/api/createCompletions";
import { deleteCompletion } from "~/entities/completions/api/deleteCompletions";

export type ChallengeListItemProps = {
  challenge: ChallengeSlim;
  showTypeIcon?: boolean;
  variant?: "default" | "compact";
};

function ChallengeListItem(props: ChallengeListItemProps) {
  const { challenge, showTypeIcon = true, variant } = props;
  const queryClient = useQueryClient();
  const { completions } = useCompletions();

  const isCompleted = completions.includes(challenge.no);

  const mutation = useMutation({
    mutationFn: isCompleted ? deleteCompletion : createCompletion,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["completions"] });
    },
  });

  const onMarkComplete = () => {
    if (mutation.isPending) return;
    mutation.mutate({ challenge_id: challenge.no });
  };

  if (variant === "compact") {
    return (
      <Link href={`/challenges/${challenge.path}`} key={challenge.path}>
        <Card className="hover:bg-accent flex items-center justify-between gap-2 p-2">
          <span className="font-semibold">{challenge.info.en?.title}</span>
          <Badge variant={challenge.difficulty as BadgeProps["variant"]}>{challenge.difficulty}</Badge>
        </Card>
      </Link>
    );
  }

  return (
    <div
      className="group/challenge hover:bg-accent/60 flex items-center gap-3 px-3 py-2.5 transition-colors md:px-4"
      data-completed={isCompleted ? "true" : undefined}
      role="listitem"
    >
      <IconButton
        onPress={onMarkComplete}
        variant="ghost"
        size="sm"
        aria-label={isCompleted ? "Mark as not solved" : "Mark as solved"}
        className="text-muted-foreground/60 group-data-completed/challenge:text-primary shrink-0 font-mono text-base hover:bg-transparent active:bg-transparent"
      >
        {isCompleted ? "✓" : "○"}
      </IconButton>
      <span className="text-muted-foreground hidden w-10 shrink-0 font-mono text-xs sm:inline">#{challenge.no}</span>
      <div className="flex min-w-0 grow flex-col gap-1 md:flex-row md:items-center md:gap-3">
        <Link
          prefetch={false}
          data-challenge-link=""
          className="text-foreground hover:text-primary focus-visible:text-primary truncate font-mono text-sm font-medium"
          href={`/challenges/${challenge.path}`}
        >
          {challenge.info.en?.title}
        </Link>
        <span className="text-muted-foreground truncate font-mono text-xs">{challenge.info.en?.tags?.join(" · ")}</span>
      </div>
      <div className="hidden shrink-0 items-center gap-1 sm:flex">
        {showTypeIcon && challenge.type !== "question" && (
          <TooltipTrigger delay={300}>
            <Badge variant={challenge.type == "quiz" ? "quiz" : "question"} className="px-1">
              <Icon name="file-text" size="sm" />
            </Badge>
            <Tooltip placement="bottom" className="capitalize">
              {challenge.type}
            </Tooltip>
          </TooltipTrigger>
        )}
        {challenge.type === "question" &&
          challenge.templatesAvailable.map((framework) => (
            <TooltipTrigger key={framework} delay={300}>
              <span>
                <Icon size="default" name={`${framework}-color` as IconProps["name"]} />
              </span>
              <Tooltip>Available in {framework}</Tooltip>
            </TooltipTrigger>
          ))}
      </div>
      <DifficultyMeter difficulty={challenge.difficulty} className="shrink-0" />
    </div>
  );
}

export { ChallengeListItem };
