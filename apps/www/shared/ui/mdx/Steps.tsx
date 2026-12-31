"use client";

import React, { createContext, useContext, useRef, useState } from "react";

import { Button } from "~/components/ui";

// Each step's demo records its files here, so the next step's demo can highlight what changed.
type StepContextValue = { index: number; filesByStep: Map<number, Record<string, string>> };

const StepContext = createContext<StepContextValue | null>(null);

// Records this step's files and returns the files of the closest earlier step that had a demo.
// Steps render in order, so earlier steps have recorded theirs by the time a later one renders.
export function usePreviousStepFiles(files: Record<string, string>) {
  const step = useContext(StepContext);

  if (!step) return undefined;

  step.filesByStep.set(step.index, files);

  for (let index = step.index - 1; index >= 0; index--) {
    const previous = step.filesByStep.get(index);
    if (previous) return previous;
  }

  return undefined;
}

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
  const filesByStep = useRef(new Map<number, Record<string, string>>()).current;
  const next = steps[shown];

  return (
    <div className="flex flex-col gap-6">
      {steps.slice(0, shown).map((step, index) => (
        <section key={index} className="flex flex-col gap-2">
          <h2 className="font-mono text-base font-semibold">
            <span className="text-muted-foreground">Step {index + 1}.</span> {step.props.title}
          </h2>
          <StepContext.Provider value={{ index, filesByStep }}>{step}</StepContext.Provider>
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
