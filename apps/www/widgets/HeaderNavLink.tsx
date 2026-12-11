"use client";

import { usePathname } from "next/navigation";

import { cn } from "~/utils/helpers";
import { Link } from "~/components/ui";

type HeaderNavLinkProps = {
  href: string;
  children: React.ReactNode;
};

export function HeaderNavLink(props: HeaderNavLinkProps) {
  const { children, href } = props;
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "font-mono text-xs transition-colors",
        isActive ? "text-primary" : "text-muted-foreground hover:text-foreground",
      )}
    >
      {children}
    </Link>
  );
}
