import { useEffect } from "react";

const LINK_SELECTOR = "a[data-challenge-link]";

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;

  return target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
}

/**
 * Moves focus between the challenge links on the page with `j` (next) and `k` (previous).
 * `Enter` on a focused link opens it natively. Pages with several lists (roadmaps) mount
 * one listener per list, so the first one to handle a key marks it handled for the rest.
 */
export function useListKeyboardNavigation(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "j" && event.key !== "k") return;
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      if (isTypingTarget(event.target)) return;

      const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(LINK_SELECTOR));
      if (links.length === 0) return;

      event.preventDefault();
      const current = links.indexOf(document.activeElement as HTMLAnchorElement);
      const next = current === -1 ? 0 : Math.min(Math.max(current + (event.key === "j" ? 1 : -1), 0), links.length - 1);

      links[next].focus();
      links[next].scrollIntoView({ block: "nearest" });
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [enabled]);
}
