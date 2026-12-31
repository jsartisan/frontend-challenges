"use client";

import { Card } from "~/components/ui";
import { MDXComponent } from "~/shared/ui/mdx/MDXComponent";

import type { BlogDetailProps } from "../model";

export function BlogDetail({ blog }: BlogDetailProps) {
  return (
    <>
      <h1 className="text-3xl font-bold">{blog.title}</h1>
      <div className="overflow-y-auto">
        <Card className="max-w-(--breakpoint-lg) mb-10 mt-6 p-6">
          <MDXComponent code={blog.code} />
        </Card>
      </div>
    </>
  );
}
