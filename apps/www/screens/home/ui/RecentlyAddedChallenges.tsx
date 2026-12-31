import { cn } from "~/utils/helpers";
import { ChallengeList } from "~/entities/challenge/ui/ChallengeList";
import { type ChallengeList as ChallengeListType } from "~/entities/challenge/model/types";

type RecentlyAddedChallengesProps = {
  challenges: ChallengeListType;
  className?: string;
};

export function RecentlyAddedChallenges(props: RecentlyAddedChallengesProps) {
  const { challenges, className } = props;

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <h2 className="text-xl font-bold">Recently added</h2>
      <ChallengeList challenges={challenges} />
    </div>
  );
}
