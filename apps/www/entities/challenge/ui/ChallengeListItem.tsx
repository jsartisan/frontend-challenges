import { useMutation, useQueryClient } from "@tanstack/react-query";

import { Card } from "~/components/ui/card";
import { Link } from "~/components/ui/link";
import { IconButton } from "~/components/ui/icon-button";
import { Badge, BadgeProps } from "~/components/ui/badge";
import { ChallengeSlim } from "~/entities/challenge/model/types";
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

  const slug = challenge.path.replace(/^\d+-/, "");
  const tags = challenge.info.en?.tags?.filter((tag) => tag !== challenge.category).slice(0, 2);

  return (
    <div
      className="group/challenge focus-within:bg-primary/10 hover:bg-primary/5 -mx-2 flex items-center gap-3 rounded px-2 py-1.5 font-mono text-[13px] transition-colors"
      data-completed={isCompleted ? "true" : undefined}
      role="listitem"
    >
      <IconButton
        onPress={onMarkComplete}
        variant="ghost"
        size="sm"
        aria-label={isCompleted ? "Mark as not solved" : "Mark as solved"}
        className="text-muted-foreground group-data-completed/challenge:text-primary size-6 shrink-0 font-mono text-sm hover:bg-transparent active:bg-transparent"
      >
        {isCompleted ? "✓" : "○"}
      </IconButton>
      <Link
        prefetch={false}
        data-challenge-link=""
        title={challenge.info.en?.title}
        className="text-foreground hover:text-primary min-w-0 grow truncate outline-none"
        href={`/challenges/${challenge.path}`}
      >
        {slug}
      </Link>
      {showTypeIcon && challenge.type !== "question" && (
        <span className="text-muted-foreground shrink-0 text-xs">[{challenge.type}]</span>
      )}
      <span className="text-muted-foreground hidden shrink-0 text-xs sm:inline">{tags?.join(" ")}</span>
      <DifficultyMeter difficulty={challenge.difficulty} className="shrink-0" />
    </div>
  );
}

export { ChallengeListItem };
