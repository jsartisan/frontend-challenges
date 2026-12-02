import { REPO } from "~/shared/config/paths";
import { Icon, LinkButton } from "~/components/ui";

import { TestRunTerminal } from "./TestRunTerminal";

export function Hero() {
  return (
    <div className="grid items-center gap-10 pb-12 pt-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:pb-16 md:pt-10">
      <div className="flex flex-col items-start gap-5">
        <a
          href={REPO}
          target="_blank"
          rel="noreferrer"
          className="border-border text-muted-foreground hover:text-foreground inline-flex items-center gap-2 rounded border px-2 py-1 font-mono text-xs transition-colors"
        >
          <span className="text-primary">●</span>
          open source · star us on GitHub
        </a>
        <h1 className="font-mono text-3xl font-extrabold leading-[1.1] tracking-tight md:text-[2.75rem]">
          Frontend Interview Questions <span className="text-primary">&amp;</span> Coding Challenges
        </h1>
        <p className="text-muted-foreground max-w-xl text-base leading-relaxed">
          Your playground for frontend mastery. Practice JavaScript, React and CSS interview questions as coding
          challenges you solve in the browser, with tests to check your answer. It&apos;s free and open source.
        </p>
        <div className="flex flex-wrap gap-3">
          <LinkButton size="lg" variant="primary" href="/challenges" className="font-mono">
            $ start solving
          </LinkButton>
          <LinkButton
            size="lg"
            variant="secondary"
            className="flex gap-2 font-mono"
            href={REPO}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="github" /> github
          </LinkButton>
        </div>
      </div>
      <TestRunTerminal />
    </div>
  );
}
