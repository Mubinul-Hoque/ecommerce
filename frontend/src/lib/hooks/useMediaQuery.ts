import { useEffect, useState } from "react";

const BREAKPOINTS = {
  sm:  "(min-width: 640px)",
  md:  "(min-width: 768px)",
  lg:  "(min-width: 1024px)",
  xl:  "(min-width: 1280px)",
  "2xl": "(min-width: 1536px)",
} as const;

type Breakpoint = keyof typeof BREAKPOINTS;

/**
 * Returns true when the viewport matches the given media query or breakpoint alias.
 *
 * @example
 * const isDesktop = useMediaQuery("lg");
 * const isPrint   = useMediaQuery("print");
 */
export function useMediaQuery(query: Breakpoint | string): boolean {
  const resolved = (BREAKPOINTS as Record<string, string>)[query] ?? query;

  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(resolved);
    setMatches(mql.matches);

    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, [resolved]);

  return matches;
}
