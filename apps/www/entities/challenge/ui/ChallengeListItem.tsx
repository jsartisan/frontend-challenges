import { useMutation, useQueryClient } from "@tanstack/react-query";

import { cn } from "~/utils/helpers";
import { Card } from "~/components/ui/card";
import { Link } from "~/components/ui/link";
import { Icon } from "~/components/ui/icon";
import { IconButton } from "~/components/ui/icon-button";
import { Badge, BadgeProps } from "~/components/ui/badge";
import { ChallengeSlim } from "~/entities/challenge/model/types";
import { useCompletions } from "~/entities/completions/hooks/useCompletions";
import { createCompletion } from "~/entities/completions/api/createCompletions";
import { deleteCompletion } from "~/entities/completions/api/deleteCompletions";

export type ChallengeListItemProps = {
  challenge: ChallengeSlim;
  variant?: "default" | "compact";
};

const DIFFICULTY_COLOR: Record<string, string> = {
  easy: "text-(--color-fg-easy)",
  medium: "text-(--color-fg-medium)",
  hard: "text-(--color-fg-hard)",
  extreme: "text-(--color-fg-extreme)",
};

function ChallengeListItem(props: ChallengeListItemProps) {
  const { challenge, variant } = props;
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

  const meta = [challenge.type === "quiz" ? "quiz" : null, ...(challenge.info.en?.tags ?? [])].filter(Boolean);

  return (
    <div
      className="group/challenge flex items-center gap-3 px-4 py-3"
      data-completed={isCompleted ? "true" : undefined}
      role="listitem"
    >
      <div className="flex min-w-0 grow flex-col gap-1">
        <Link prefetch={false} className="font-medium hover:underline" href={`/challenges/${challenge.path}`}>
          {challenge.info.en?.title}
        </Link>
        <p className="text-muted-foreground truncate text-sm">
          <span className="tabular-nums">#{challenge.no}</span>
          <span className={cn("ms-3", DIFFICULTY_COLOR[challenge.difficulty])}>{challenge.difficulty}</span>
          {meta.length > 0 && <span className="ms-3">{meta.join(", ")}</span>}
        </p>
      </div>
      <IconButton
        onPress={onMarkComplete}
        aria-label={isCompleted ? "Mark as incomplete" : "Mark as complete"}
        variant="ghost"
        className="text-muted-foreground/60 -me-2 shrink-0 hover:bg-transparent active:bg-transparent [&>svg]:size-6"
        size="lg"
      >
        <Icon
          name={isCompleted ? "check" : "check-circle"}
          className="group-data-completed/challenge:bg-(--color-bg-positive) group-data-completed/challenge:text-(--color-fg-on-positive) rounded-full"
        />
      </IconButton>
    </div>
  );
}

export { ChallengeListItem };
