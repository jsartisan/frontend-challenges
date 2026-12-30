import dynamic from "next/dynamic";
import { ChatBubbleIcon, GitHubLogoIcon, HamburgerMenuIcon } from "@radix-ui/react-icons";

import { Logo } from "~/shared/ui/Logo";
import { Skeleton } from "~/components/ui/skeleton";
import { FEEDBACK_URL, REPO } from "~/shared/config/paths";
import { Button, Icon, Link, LinkButton, Separator } from "~/components/ui";
import { MenuTrigger, Menu, MenuItem, MenuSeparator } from "~/components/ui/dropdown-menu";

const SpotLight = dynamic(() => import("~/widgets/Spotlight").then((mod) => mod.Spotlight), {
  loading: () => <Skeleton className="hidden h-8 w-20 md:flex" />,
});

const CompletionStats = dynamic(() => import("~/features/header-completion-stats/ui/CompletionStats"), {
  loading: () => <Skeleton className="size-8" />,
});

export function Header() {
  return (
    <>
      <div className="border-border bg-background sticky top-0 z-30 w-full border-b bg-opacity-5 backdrop-blur-md transition-[background-color]">
        <div className="mx-auto px-4">
          <div className="h-(--navbar-height) flex items-center justify-between md:justify-start md:gap-4">
            <div className="flex items-center justify-start gap-1 md:gap-3">
              <MenuTrigger>
                <Button variant="ghost" size="icon" aria-label="Open navigation menu" className="-ms-2 md:hidden">
                  <HamburgerMenuIcon />
                </Button>
                <Menu placement="bottom start" className="min-w-56">
                  <MenuItem href="/challenges">Challenges</MenuItem>
                  <MenuItem href="/roadmaps">Roadmaps</MenuItem>
                  <MenuItem href="/play">Playground</MenuItem>
                  <MenuItem href="/blog">Blog</MenuItem>
                  <MenuSeparator />
                  <MenuItem href="/submit/question">Submit a question</MenuItem>
                  <MenuItem href="/submit/quiz">Submit a quiz</MenuItem>
                  <MenuItem href="/submit/theory">Submit a theory question</MenuItem>
                </Menu>
              </MenuTrigger>
              <Logo className="size-9 shrink-0 justify-center md:size-auto" />
              <SpotLight />
              <div className="hidden items-center gap-4 md:flex">
                <Link href="/challenges" className="font-medium">
                  Challenges
                </Link>
                <Link href="/roadmaps" className="font-medium">
                  Roadmaps
                </Link>
                <Link href="/play" className="font-medium">
                  Playground
                </Link>

                <MenuTrigger>
                  <Button variant="ghost" size="sm" className="text-md -ms-1 py-0 font-medium">
                    Submit
                    <Icon name="caret-down" className="-me-1" />
                  </Button>
                  <Menu placement="bottom start">
                    <MenuItem href="/submit/question" className="flex-col items-start">
                      <div>Question</div>
                      <div className="text-muted-foreground/60 text-xs">
                        Question are the challenges that require coding.
                      </div>
                    </MenuItem>
                    <MenuItem href="/submit/quiz" className="flex-col items-start">
                      <div>Quiz</div>
                      <div className="text-muted-foreground/60 text-xs">
                        Quiz tests the concepts but don't require coding.
                      </div>
                    </MenuItem>
                    <MenuItem href="/submit/theory" className="flex-col items-start">
                      <div>Theory</div>
                      <div className="text-muted-foreground/60 text-xs">
                        Theory challenge are just one-liner questions.
                      </div>
                    </MenuItem>
                  </Menu>
                </MenuTrigger>
              </div>
            </div>
            <div className="ms-auto flex h-full items-center gap-3">
              <LinkButton
                variant="secondary"
                href={FEEDBACK_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Send feedback"
              >
                <ChatBubbleIcon />
                <span className="hidden sm:inline">Feedback</span>
              </LinkButton>
              <CompletionStats />
              <Separator orientation="vertical" className="mx-1 hidden md:flex" />
              <LinkButton variant="ghost" size="icon" href={REPO} target="_blank" rel="noreferrer">
                <GitHubLogoIcon />
              </LinkButton>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
