import "./globals.css";

import type { Metadata } from "next";

import { NuqsAdapter } from "nuqs/adapters/next/app";
import { IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";

import { cn } from "~/utils/helpers";
import { DOMAIN } from "~/shared/config/paths";
import { Mixpanel } from "~/shared/ui/Mixpanel";
import { QueryProvider } from "~/shared/context/QueryProvider";
import { ThemeProvider } from "~/shared/context/ThemeProvider";
import { getChallenges } from "~/entities/challenge/api/getChallenges";
import { LayoutProvider } from "~/features/code-editor/context/LayoutProvider";
import { ChallengesProvider } from "~/entities/challenge/context/ChallengeProvider";
import { toClientChallengeList } from "~/entities/challenge/lib/toClientChallengeList";

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(DOMAIN),
  title: "Frontend Challenges",
  description:
    "Frontend Challenges is a collection of frontend interview questions and answers. It is designed to help you prepare for frontend interviews. It's free and open source.",
  openGraph: {
    url: DOMAIN,
    images: "/og.png",
  },
};

export default async function RootLayout(params) {
  const { children }: { children: React.ReactNode } = params;
  const challenges = toClientChallengeList(await getChallenges());

  return (
    <html lang="en" suppressHydrationWarning className={cn("overscroll-none", sans.variable, mono.variable)}>
      <link rel="icon" href="/favicon.ico" type="image/png" sizes="32x32" />
      <body className={cn("bg-background flex min-h-screen flex-col overflow-x-clip font-sans text-sm antialiased")}>
        <QueryProvider>
          <LayoutProvider>
            <ChallengesProvider challenges={challenges}>
              <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
                <NuqsAdapter>{children}</NuqsAdapter>
              </ThemeProvider>
            </ChallengesProvider>
          </LayoutProvider>
        </QueryProvider>
        <Mixpanel />
      </body>
    </html>
  );
}
