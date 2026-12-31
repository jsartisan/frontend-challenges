import dynamic from "next/dynamic";

import { Skeleton } from "~/components/ui";

import { Step, Steps } from "./Steps";
import { CodeBlock } from "./CodeBlock";

const Sandpack = dynamic(() => import("./Sandpack").then((mod) => mod.Sandpack), {
  ssr: false,
  // about the height of a demo: the editor plus its tests or preview pane
  loading: () => <Skeleton className="my-2 h-96" />,
});

export const components = {
  Sandpack,
  Steps,
  Step,
  pre: CodeBlock,
  h2: (props: any) => <h2 className="mb-3 mt-6 text-2xl font-bold" {...props} />,
  h3: (props: any) => <h3 className="mt-3 text-base font-semibold" {...props} />,
  p: (props: any) => <p className="leading-snug" {...props} />,
  ol: (props: any) => <ol className="flex flex-col gap-2" {...props} />,
  li: (props: any) => <li className="ml-4 list-disc [&_ul]:mt-2" {...props} />,
  ul: (props: any) => <ul className="flex flex-col gap-1" {...props} />,
  a: (props: any) => <a className="text-primary font-semibold underline" {...props} />,
  code: (props: any) => <code className="bg-muted text-muted-foreground rounded px-1 py-0.5" {...props} />,
};
