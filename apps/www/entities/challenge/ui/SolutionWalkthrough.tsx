"use client";

import { useEffect } from "react";

import { track } from "~/shared/lib/analytics";
import { MDXComponent } from "~/shared/ui/mdx/MDXComponent";
import { SandpackBaseProvider } from "~/shared/ui/mdx/SandpackBase";
import { Question, SupportedTemplates } from "~/entities/challenge/model/types";

import { getChallengeAnalyticsProperties } from "../lib/getChallengeAnalyticsProperties";

type SolutionWalkthroughProps = {
  challenge: Question;
  solution: string;
};

// The Solution tab: the challenge's solution.md, whose <Sandpack> demos start from the challenge's own files and tests.
export function SolutionWalkthrough(props: SolutionWalkthroughProps) {
  const { challenge, solution } = props;

  useEffect(() => {
    track("Solution Viewed", getChallengeAnalyticsProperties(challenge));
  }, [challenge]);

  return (
    <div className="h-full w-full overflow-y-auto px-5 py-4">
      <SandpackBaseProvider
        value={{
          template: Object.keys(challenge.templateFiles)[0] as SupportedTemplates,
          filesByTemplate: challenge.templateFiles,
        }}
      >
        <MDXComponent code={solution} />
      </SandpackBaseProvider>
    </div>
  );
}
