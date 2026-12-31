import { LinkButton } from "~/components/ui";

export function Hero() {
  return (
    <div className="flex flex-col gap-4 py-6 md:pb-4 md:pt-8">
      <h1 className="max-w-3xl text-2xl font-bold md:text-4xl">Frontend Interview Questions & Coding Challenges</h1>
      <p className="text-muted-foreground max-w-2xl leading-relaxed">
        Practice JavaScript, React and CSS interview questions as coding challenges you solve in the browser, with tests
        to check your answer. It&apos;s free and open source.
      </p>
      <div className="mt-2">
        <LinkButton size="lg" variant="primary" href="/challenges">
          Browse challenges
        </LinkButton>
      </div>
    </div>
  );
}
