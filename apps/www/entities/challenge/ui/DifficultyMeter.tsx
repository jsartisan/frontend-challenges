import { cn } from "~/utils/helpers";
import { Difficulty } from "~/entities/challenge/model/types";

const METER: Record<Difficulty, { bar: string; label: string }> = {
  easy: { bar: "█░░", label: "easy" },
  medium: { bar: "██░", label: "med" },
  hard: { bar: "███", label: "hard" },
  extreme: { bar: "███", label: "ext" },
};

type DifficultyMeterProps = {
  className?: string;
  difficulty: Difficulty;
};

export function DifficultyMeter(props: DifficultyMeterProps) {
  const { className, difficulty } = props;
  const meter = METER[difficulty] ?? METER.medium;

  return (
    <span
      className={cn("inline-flex w-[8.5ch] items-center gap-1.5 whitespace-nowrap font-mono text-xs", className)}
      aria-label={`Difficulty: ${difficulty}`}
    >
      <span aria-hidden="true">{meter.bar}</span>
      <span aria-hidden="true">{meter.label}</span>
    </span>
  );
}
