"use client";

import dynamic from "next/dynamic";

import type { Quiz } from "~/entities/challenge/model/types";
import type { RelatedHub } from "~/entities/challenge/lib/getRelatedHubs";

import { Card } from "~/components/ui/card";
import { Solution } from "~/entities/challenge/ui/Solution";
import { Description } from "~/entities/challenge/ui/Description";
import { ResourceList } from "~/entities/resource/ui/ResourceList";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui";
import { BreadcrumbSkeleton } from "~/screens/challenge/ui/BreadcrumbSkeleton";
import { MarkCompleteButton } from "~/entities/completions/ui/MarkCompleteButton";
import { getChallengeAnalyticsProperties } from "~/entities/challenge/lib/getChallengeAnalyticsProperties";

const Breadcrumb = dynamic(() => import("~/screens/challenge/ui/Breadcrumb").then((mod) => mod.Breadcrumb), {
  ssr: false,
  loading: () => <BreadcrumbSkeleton />,
});

type QuizChallengeProps = {
  challenge: Quiz;
  relatedHubs?: RelatedHub[];
};

export function Quiz(props: QuizChallengeProps) {
  const { challenge, relatedHubs } = props;

  return (
    <>
      <div className="h-[calc(100vh-var(--nav-top-offset))]">
        <div className="flex h-full w-full flex-col gap-4 p-4">
          <div className="relative flex w-full justify-between">
            <Breadcrumb challenge={challenge} />
            <div className="flex items-center gap-2">
              <MarkCompleteButton challenge={challenge} />
            </div>
          </div>
          <div className="grid min-h-0 w-full grow grid-cols-1 grid-rows-2 gap-3 sm:grid-cols-2 sm:grid-rows-1">
            <Card className="min-h flex flex-col overflow-hidden">
              <Tabs defaultSelectedKey="description" className="h-full">
                <TabsList>
                  <TabsTrigger id="description">Description</TabsTrigger>
                  <TabsTrigger id="resources">Resources</TabsTrigger>
                </TabsList>
                <TabsContent id="description" className="overflow-y-auto">
                  <Description challenge={challenge} relatedHubs={relatedHubs} />
                </TabsContent>
                <TabsContent id="resources" className="overflow-y-auto">
                  <ResourceList challenge={challenge} />
                </TabsContent>
              </Tabs>
            </Card>
            <Solution
              analyticsProperties={getChallengeAnalyticsProperties(challenge)}
              solution={challenge.solution["en"]}
              right_answer={challenge.info["en"]?.right_answer}
              options={challenge.info["en"]?.options as string[]}
            />
          </div>
        </div>
      </div>
    </>
  );
}
