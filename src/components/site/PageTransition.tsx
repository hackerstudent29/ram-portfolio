import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useRouterState } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

/**
 * Snappy route transition. Uses `mode="popLayout"` so the incoming view
 * mounts immediately while the outgoing view fades — no "stuck" gap
 * between pages. Short durations, gentle vertical slip for motion cue.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const reduced = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  if (reduced) return <>{children}</>;

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: 0.3,
        ease: "easeOut",
      }}
      style={{ willChange: "opacity" }}
    >
      {children}
    </motion.div>
  );
}
