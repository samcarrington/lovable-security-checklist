import * as React from "react";

const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
  const [mql] = React.useState(() =>
    window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`),
  );
  const [isMobile, setIsMobile] = React.useState(mql.matches);

  React.useEffect(() => {
    const onChange = (e: MediaQueryListEvent) => {
      setIsMobile(e.matches);
    };
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [mql]);

  return isMobile;
}
