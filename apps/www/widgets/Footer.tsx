"use client";

import dynamic from "next/dynamic";

import { Link } from "~/components/ui";
import { Logo } from "~/shared/ui/Logo";
import { Skeleton } from "~/components/ui/skeleton";
import { FEEDBACK_URL } from "~/shared/config/paths";

const ThemeChanger = dynamic(() => import("~/widgets/ThemeChanger"), {
  loading: () => (
    <>
      <div className="flex h-8 gap-2">
        <Skeleton className="size-7" />
        <Skeleton className="size-7" />
        <Skeleton className="size-7" />
      </div>
    </>
  ),
});

export function Footer() {
  return (
    <div className="border-border bg-background border-t py-6">
      <div className="max-w-(--breakpoint-xl) mx-auto flex flex-col justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-center gap-2 sm:justify-start">
            <Logo isTextVisible />
            <span className="text-muted-foreground text-sm">
              by{" "}
              <a
                className="hover:text-foreground underline underline-offset-2"
                href="https://x.com/pawankumar2901"
                target="_blank"
                rel="noopener noreferrer"
              >
                Pawan Kumar
              </a>
            </span>
          </div>
          <p className="flex flex-wrap justify-center gap-x-4 gap-y-1 font-medium sm:justify-start">
            <Link className="text-muted-foreground hover:text-muted-foreground/80 py-1" href="/challenges">
              Challenges
            </Link>
            <Link className="text-muted-foreground hover:text-muted-foreground/80 py-1" href="/roadmaps">
              Roadmaps
            </Link>
            <Link className="text-muted-foreground hover:text-muted-foreground/80 py-1" href="/play">
              Playground
            </Link>
            <a
              className="text-muted-foreground hover:text-muted-foreground/80 py-1"
              target="_blank"
              rel="noopener noreferrer"
              href={FEEDBACK_URL}
            >
              Feedback
            </a>
            <Link className="text-muted-foreground hover:text-muted-foreground/80 py-1" href="/blog">
              Blog
            </Link>
            <Link className="text-muted-foreground hover:text-muted-foreground/80 py-1" href="/blog/how-to-contribute">
              Contribute
            </Link>
          </p>
        </div>
        <div className="flex items-center justify-center sm:items-start">
          <ThemeChanger />
        </div>
      </div>
    </div>
  );
}
