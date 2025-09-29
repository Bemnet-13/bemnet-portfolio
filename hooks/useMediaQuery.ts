import { useEffect, useState } from "react";

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mql = window.matchMedia(query);

    const onChange = (e: MediaQueryListEvent | MediaQueryList) => {
      // Support older Safari where event isn't provided
      const next = "matches" in e ? e.matches : (e as MediaQueryList).matches;
      setMatches(next);
    };

    // Initial
    setMatches(mql.matches);

    // Subscribe (modern first)
    if (mql.addEventListener) {
      mql.addEventListener(
        "change",
        onChange as (e: MediaQueryListEvent) => void
      );
      return () =>
        mql.removeEventListener(
          "change",
          onChange as (e: MediaQueryListEvent) => void
        );
    } else {
      // Safari < 14
      // @ts-ignore
      mql.addListener(onChange);
      // @ts-ignore
      return () => mql.removeListener(onChange);
    }
  }, [query]);

  return matches;
}
