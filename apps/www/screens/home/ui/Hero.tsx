import { LinkButton } from "~/components/ui";

import { TestRunTerminal } from "./TestRunTerminal";

type HeroProps = {
  challengesCount: number;
};

export function Hero(props: HeroProps) {
  const { challengesCount } = props;
  const roundedCount = Math.floor(challengesCount / 10) * 10;

  return (
    <div className="grid items-center gap-10 pb-12 pt-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:pb-16 md:pt-2">
      <div className="flex flex-col items-start gap-5">
        {/* Keyword H1 kept for search (see SEO log); the display line below carries the look. */}
        <h1 className="text-muted-foreground font-mono text-xs md:text-sm">
          {"// "}Frontend Interview Questions & Coding Challenges
        </h1>
        <p className="font-mono text-5xl font-extrabold leading-[1.08] tracking-tight md:text-6xl">
          Write it.
          <br />
          Run it.
          <br />
          <span className="text-primary">Pass it.</span>
        </p>
        <p className="text-muted-foreground max-w-md text-base leading-relaxed md:text-lg">
          {roundedCount}+ frontend interview challenges with real test suites. Keyboard first, no setup.
        </p>
        <div className="flex flex-wrap gap-2">
          <LinkButton size="lg" variant="primary" href="/challenges/1-rtl-icon" className="rounded font-mono font-bold">
            $ start
          </LinkButton>
          <LinkButton size="lg" variant="secondary" href="/challenges" className="rounded font-mono">
            browse --all
          </LinkButton>
        </div>
      </div>
      <TestRunTerminal />
    </div>
  );
}
