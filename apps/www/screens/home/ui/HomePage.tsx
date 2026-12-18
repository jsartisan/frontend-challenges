import { Hero } from "~/screens/home/ui/Hero";
import { Community } from "~/screens/home/ui/Community";
import { CATEGORIES } from "~/entities/category/model/constants";
import { Leaderboard } from "~/features/leaderboard/ui/Leaderboard";
import { getChallenges } from "~/entities/challenge/api/getChallenges";
import { RecentlyAddedChallenges } from "~/screens/home/ui/RecentlyAddedChallenges";
import { sortChallengesByDate } from "~/entities/challenge/lib/sortChallengesByDate";
import { toClientChallengeList } from "~/entities/challenge/lib/toClientChallengeList";

export async function HomePage() {
  const challenges = await getChallenges();
  const sorted = toClientChallengeList(sortChallengesByDate([...challenges], "desc"));
  const challengesByCategory = Object.fromEntries(
    CATEGORIES.map((category) => {
      const inCategory = sorted.filter((challenge) => challenge.category === category);

      return [category, { latest: inCategory.slice(0, 6), total: inCategory.length }];
    }),
  ) as React.ComponentProps<typeof RecentlyAddedChallenges>["challengesByCategory"];

  return (
    <>
      <Hero challengesCount={challenges.length} />
      <div className="flex flex-col gap-12 py-4 md:flex-row md:gap-10">
        <RecentlyAddedChallenges challengesByCategory={challengesByCategory} className="min-w-0 flex-grow" />
        <Leaderboard className="md:w-4/12" />
      </div>
      <Community />
    </>
  );
}
