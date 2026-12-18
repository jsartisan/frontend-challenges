"use client";

import { useState } from "react";

import { cn } from "~/utils/helpers";
import { Link } from "~/components/ui";
import { Category } from "~/entities/category/model/types";
import { ChallengeList } from "~/entities/challenge/ui/ChallengeList";
import { type ChallengeList as ChallengeListType } from "~/entities/challenge/model/types";

const TABS: { category: Category; file: string; glyph: string; color: string }[] = [
  { category: "javascript", file: "javascript.ts", glyph: "JS", color: "text-syntax-js" },
  { category: "react", file: "react.tsx", glyph: "⚛", color: "text-syntax-react" },
  { category: "css", file: "styles.css", glyph: "#", color: "text-syntax-css" },
];

type RecentlyAddedChallengesProps = {
  challengesByCategory: Record<Category, { latest: ChallengeListType; total: number }>;
  className?: string;
};

export function RecentlyAddedChallenges(props: RecentlyAddedChallengesProps) {
  const { challengesByCategory, className } = props;
  const [active, setActive] = useState<Category>("javascript");
  const { latest, total } = challengesByCategory[active];

  return (
    <section aria-labelledby="recently-added" className={cn("flex flex-col", className)}>
      <h2 id="recently-added" className="sr-only">
        Recently added challenges
      </h2>
      <div role="tablist" aria-label="Category" className="border-border scrollbar-hide flex overflow-x-auto border-b font-mono text-xs">
        {TABS.map((tab) => {
          const isActive = tab.category === active;

          return (
            <button
              key={tab.category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(tab.category)}
              className={cn(
                "-mb-px shrink-0 rounded-t-md border border-b-0 px-3 py-2.5 transition-colors sm:px-4",
                isActive
                  ? "border-border bg-card text-foreground"
                  : "text-muted-foreground hover:text-foreground border-transparent",
              )}
            >
              <span className={cn("me-2", tab.color)}>{tab.glyph}</span>
              {tab.file}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" className="pt-2">
        <ChallengeList challenges={latest} />
        <Link
          href={`/categories/${active}`}
          className="text-muted-foreground hover:text-primary mt-3 inline-block font-mono text-xs"
        >
          ls {active}/ ({total})
        </Link>
      </div>
    </section>
  );
}
