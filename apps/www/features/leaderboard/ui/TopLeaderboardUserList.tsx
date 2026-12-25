"use client";

import { Skeleton } from "~/components/ui";
import { Avatar, AvatarImage } from "~/components/ui/avatar";

import { useLeaderboard } from "../hooks/useLeaderboard";

export function TopLeaderboardUserList() {
  const { data, isLoading } = useLeaderboard();

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        {[...Array(7)].map((_, index) => (
          <Skeleton className="h-8 w-full" key={index} />
        ))}
      </div>
    );
  }

  if (data?.length === 0) {
    return <div>No data</div>;
  }

  return (
    <ol className="divide-border flex flex-col divide-y divide-dashed font-mono text-[13px]">
      {data?.map((aggregatedUser) => (
        <li className="flex items-center gap-3 py-2" key={aggregatedUser.user.login}>
          <span className="text-muted-foreground w-6 text-xs">{aggregatedUser.rank}.</span>
          <Avatar className="size-5">
            <AvatarImage src={aggregatedUser.user.avatar_url} />
          </Avatar>
          <a
            href={aggregatedUser.html_url}
            target="_blank"
            rel="noreferrer"
            className="text-foreground hover:text-primary min-w-0 grow truncate"
          >
            {aggregatedUser.user.login}
          </a>
          <span className="text-muted-foreground shrink-0 text-xs">{aggregatedUser.count} solved</span>
        </li>
      ))}
    </ol>
  );
}
