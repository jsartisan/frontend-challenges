import { Suspense } from "react";

import { getChallenges } from "~/entities/challenge/api/getChallenges";
import CompletionStats from "~/entities/completions/ui/CompletionStats";
import { ChallengeListWithFilters } from "~/entities/challenge/ui/ChallengeListWithFilters";

export async function ChallengesPage() {
  const challenges = await getChallenges();

  return (
    <>
      <header className="flex flex-col gap-4 pb-6 sm:flex-row sm:justify-between sm:gap-8 sm:pb-0">
        <div>
          <h1 className="text-3xl font-bold">Frontend Coding Challenges</h1>
          <p className="text-muted-foreground w-full pt-3 leading-relaxed sm:pb-6 md:w-2/4">
            Frontend Challenges is a collection of frontend interview questions and answers. It is designed to help you
            prepare for frontend interviews. It&apos;s free and open source.
          </p>
        </div>
        <CompletionStats challenges={challenges} />
      </header>
      {/* The list renders after hydration; hold its space so the footer does not jump up and back on slow connections. */}
      <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
        <ChallengeListWithFilters challenges={challenges} />
      </Suspense>
    </>
  );
}
