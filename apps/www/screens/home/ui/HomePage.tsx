import { Hero } from "~/screens/home/ui/Hero";
import { Community } from "~/screens/home/ui/Community";
import { CategoryList } from "~/entities/category/ui/CategoryList";
import { Leaderboard } from "~/features/leaderboard/ui/Leaderboard";
import { getChallenges } from "~/entities/challenge/api/getChallenges";
import { RecentlyAddedChallenges } from "~/screens/home/ui/RecentlyAddedChallenges";
import { sortChallengesByDate } from "~/entities/challenge/lib/sortChallengesByDate";
import { mapCategoriesWithCount } from "~/entities/category/lib/mapCategoriesWithCount";

export async function HomePage() {
  const challenges = await getChallenges();
  const sortedChallenges = sortChallengesByDate(challenges, "desc").slice(0, 5);
  const categories = mapCategoriesWithCount(challenges);

  return (
    <>
      <Hero />
      <CategoryList categories={categories} />
      <div className="flex flex-col gap-8 py-4 lg:flex-row">
        <RecentlyAddedChallenges challenges={sortedChallenges} className="min-w-0 flex-grow" />
        <Leaderboard className="lg:w-4/12 lg:shrink-0" />
      </div>
      <Community />
    </>
  );
}
