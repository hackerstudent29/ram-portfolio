import { useEffect, useState } from "react";

/**
 * Global gate that flips true when the SplashIntro finishes (or immediately
 * if reduced-motion / no splash). Consumers can hold off mounting animated
 * content until the splash is gone so scroll-triggered reveals don't fire
 * behind the overlay.
 */
declare global {
  interface Window {
    __splashDone?: boolean;
  }
}

export function markSplashDone() {
  if (typeof window === "undefined") return;
  if (window.__splashDone) return;
  window.__splashDone = true;
  window.dispatchEvent(new Event("splash:done"));
}

export function useSplashDone(): boolean {
  const [done, setDone] = useState<boolean>(() =>
    typeof window !== "undefined" ? !!window.__splashDone : false,
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.__splashDone) {
      setDone(true);
      return;
    }
    const on = () => setDone(true);
    window.addEventListener("splash:done", on);
    return () => window.removeEventListener("splash:done", on);
  }, []);

  return done;
}
