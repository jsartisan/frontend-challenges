"use client";

import * as z from "zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Form } from "~/components/ui/form";
import { track } from "~/shared/lib/analytics";
import { Tabs, TabsContent } from "~/components/ui/tabs";
import { formSchema } from "~/features/submission-quiz/model/formSchema";
import { AnswerFields } from "~/features/submission-quiz/ui/AnswerFields";
import { AnswerHeader } from "~/features/submission-quiz/ui/AnswerHeader";
import { Description } from "~/features/submission-question/ui/Description";
import { DescriptionHeader } from "~/features/submission-question/ui/DescriptionHeader";
import { DescriptionFields } from "~/features/submission-question/ui/DescriptionFields";
import { generateSubmitChallengeURL } from "~/features/submission-question/lib/generateSubmitChallengeURL";
// import { Step2Header } from "../question/Step2Header";

const DEFAULT_README = `Describe the question here. Markdown is supported.

You can use code blocks as well:

\`\`\`js
console.log("Hello World!");
\`\`\`
`;

export function SubmitQuizPage() {
  const [tab, setActiveTab] = useState("description");
  const activeTab = tab || "description";
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "Title of the question",
      tags: "css, html, javascript",
      readme: DEFAULT_README,
      difficulty: "easy",
      type: "quiz",
      answer: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    track("Challenge Submitted", { challenge_type: values.type, difficulty: values.difficulty });
    window.open(generateSubmitChallengeURL(values))?.focus();
  }

  form.watch(["title", "readme", "difficulty", "answer"]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="p-4 text-sm md:h-[calc(100vh-var(--nav-top-offset))]">
        <Tabs
          className="h-full w-full p-0"
          selectedKey={activeTab || "description"}
          onSelectionChange={(key) => setActiveTab(String(key))}
        >
          <TabsContent id="description" className="h-full flex-col p-0 [&:not([hidden])]:flex">
            <DescriptionHeader title="Submit Quiz" form={form} setActiveTab={setActiveTab} />
            <div className="mt-6 grid grow grid-cols-1 gap-6 md:grid-cols-2 md:grid-rows-1">
              <DescriptionFields form={form} />
              <Description form={form} />
            </div>
          </TabsContent>
          <TabsContent id="code" className="h-full w-full flex-col p-0 px-0 [&:not([hidden])]:flex">
            <AnswerHeader setActiveTab={setActiveTab} />
            <AnswerFields form={form} />
          </TabsContent>
        </Tabs>
      </form>
    </Form>
  );
}
