import { cn } from "~/utils/helpers";

import { TopLeaderboardUserList } from "./TopLeaderboardUserList";

type LeaderboardProps = {
  className?: string;
};

export function Leaderboard(props: LeaderboardProps) {
  const { className } = props;

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <h2 className="border-border text-muted-foreground border-b pb-2.5 font-mono text-xs">~/leaderboard</h2>
      <TopLeaderboardUserList />
    </div>
  );
}
