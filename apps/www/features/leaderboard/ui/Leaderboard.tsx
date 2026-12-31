import { cn } from "~/utils/helpers";

import { TopLeaderboardUserList } from "./TopLeaderboardUserList";

type LeaderboardProps = {
  className?: string;
};

export function Leaderboard(props: LeaderboardProps) {
  const { className } = props;

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <h2 className="text-xl font-bold">Top contributors</h2>
      <TopLeaderboardUserList />
    </div>
  );
}
