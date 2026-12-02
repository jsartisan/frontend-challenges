import { cn } from "~/utils/helpers";
import { Difficulty } from "~/entities/challenge/model/types";

const LEVELS: Record<Difficulty, { filled: number; color: string }> = {
  easy: { filled: 1, color: "bg-(--color-bg-easy)" },
  medium: { filled: 2, color: "bg-(--color-bg-medium)" },
  hard: { filled: 3, color: "bg-(--color-bg-hard)" },
  extreme: { filled: 4, color: "bg-(--color-bg-extreme)" },
};

type DifficultyMeterProps = {
  difficulty: Difficulty;
  className?: string;
};

export function DifficultyMeter(props: DifficultyMeterProps) {
  const { className, difficulty } = props;
  const level = LEVELS[difficulty] ?? LEVELS.medium;

  return (
    <span className={cn("inline-flex items-center gap-2 whitespace-nowrap font-mono text-xs", className)}>
      <span className="flex gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4].map((step) => (
          <span
            key={step}
            className={cn("h-3 w-1.5 rounded-[1px]", step <= level.filled ? level.color : "bg-border")}
          />
        ))}
      </span>
      <span className="text-muted-foreground w-12">{difficulty}</span>
    </span>
  );
}
