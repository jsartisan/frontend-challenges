import { Link } from "~/components/ui";

import type { BlogListProps } from "../model";

export function BlogList({ blogs }: BlogListProps) {
  return (
    <div role="list" className="border-border divide-border bg-card flex flex-col divide-y rounded border">
      {blogs.map((blog) => (
        <div key={blog.path} className="flex items-baseline gap-4 px-4 py-3" role="listitem">
          <span className="text-muted-foreground w-24 shrink-0 text-sm tabular-nums">{blog.published_at}</span>
          <Link className="font-medium hover:underline" href={`${blog.path}`}>
            {blog.title}
          </Link>
        </div>
      ))}
    </div>
  );
}
