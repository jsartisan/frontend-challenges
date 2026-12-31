"use client";

import React, { useState } from "react";

import { Button } from "~/components/ui";

type StepProps = {
  title: string;
  children: React.ReactNode;
};

// Content of one step in <Steps>. Steps renders the heading, so this only lays out the body.
export function Step(props: StepProps) {
  return <div className="flex flex-col gap-2">{props.children}</div>;
}

type StepsProps = {
  children: React.ReactNode;
};

// Shows the <Step> children one at a time, so a reader can try the next part before reading it.
export function Steps(props: StepsProps) {
  const steps = React.Children.toArray(props.children).filter((child) => React.isValidElement<StepProps>(child));
  const [shown, setShown] = useState(1);
  const next = steps[shown];

  return (
    <div className="flex flex-col gap-6">
      {steps.slice(0, shown).map((step, index) => (
        <section key={index} className="flex flex-col gap-2">
          <h2 className="font-mono text-base font-semibold">
            <span className="text-muted-foreground">Step {index + 1}.</span> {step.props.title}
          </h2>
          {step}
        </section>
      ))}
      {next && (
        <div className="flex flex-wrap items-center gap-2 border-t pt-4">
          <Button variant="secondary" onPress={() => setShown(shown + 1)}>
            Next: {next.props.title}
          </Button>
          <Button variant="ghost" onPress={() => setShown(steps.length)}>
            Show all steps
          </Button>
          <span className="text-muted-foreground ms-auto text-xs">
            {shown} of {steps.length}
          </span>
        </div>
      )}
    </div>
  );
}
