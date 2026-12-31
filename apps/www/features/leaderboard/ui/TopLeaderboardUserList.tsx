"use client";

import { Skeleton } from "~/components/ui";
import { Avatar, AvatarImage } from "~/components/ui/avatar";

import { useLeaderboard } from "../hooks/useLeaderboard";

export function TopLeaderboardUserList() {
  const { data, isLoading } = useLeaderboard();

  if (isLoading) {
    return (
      <div className="flex flex-col gap-px">
        {[...Array(7)].map((_, index) => (
          <Skeleton className="h-11 w-full" key={index} />
        ))}
      </div>
    );
  }

  if (data?.length === 0) {
    return <p className="text-muted-foreground text-sm">No answers yet.</p>;
  }

  return (
    <ol className="divide-border flex flex-col divide-y">
      {data?.map((aggregatedUser) => (
        <li className="flex h-11 items-center gap-3 text-sm" key={aggregatedUser.user.login}>
          <span className="text-muted-foreground w-4 tabular-nums">{aggregatedUser.rank}</span>
          <Avatar className="size-5">
            <AvatarImage src={aggregatedUser.user.avatar_url} />
          </Avatar>
          <a
            href={aggregatedUser.html_url}
            target="_blank"
            rel="noreferrer"
            className="min-w-0 truncate font-medium hover:underline"
          >
            {aggregatedUser.user.login}
          </a>
          <span className="text-muted-foreground ms-auto shrink-0 tabular-nums">{aggregatedUser.count} solved</span>
        </li>
      ))}
    </ol>
  );
}
