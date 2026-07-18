import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { markSplashDone } from "../../lib/splash-gate";

const EASE = [0.85, 0, 0.15, 1] as const;
const TOTAL_MS = 2800;

export function SplashIntro() {
  const reduced = useReducedMotion();
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Force the page to start at the top
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      window.scrollTo(0, 0);
    }

    if (reduced) {
      setShow(false);
      markSplashDone();
      return;
    }
    
    document.body.style.overflow = "hidden";
    const pin = window.setInterval(() => window.scrollTo(0, 0), 120);
    const releasePage = () => {
      window.clearInterval(pin);
      document.body.style.overflow = "";
      window.scrollTo(0, 0);
      setShow(false);
    };
    
    const t = window.setTimeout(releasePage, TOTAL_MS);
    return () => {
      window.clearTimeout(t);
      window.clearInterval(pin);
      document.body.style.overflow = "";
    };
  }, [reduced]);

  useEffect(() => {
    if (!show) {
      if (typeof window !== "undefined") {
        window.scrollTo(0, 0);
      }
      markSplashDone();
    }
  }, [show]);

  if (reduced) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="splash"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-background"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.95, ease: EASE }}
          aria-hidden
        >
          {/* Paper texture */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.4]"
            style={{
              backgroundImage:
                "radial-gradient(color-mix(in oklab, var(--foreground) 10%, transparent) 1px, transparent 1px)",
              backgroundSize: "3px 3px",
            }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="relative z-10 flex flex-col items-center"
          >
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: EASE }}
                className="font-display text-[clamp(2.5rem,7vw,5rem)] leading-none text-foreground text-center"
              >
                RAMANATHAN S.
              </motion.h1>
            </div>
            
            <div className="overflow-hidden mt-3">
              <motion.p
                initial={{ y: "-100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
                className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground text-center"
              >
                PORTFOLIO — 2026
              </motion.p>
            </div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.5, ease: "easeInOut", delay: 0.4 }}
              className="mt-8 h-[1px] w-full max-w-[200px] bg-accent origin-center"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
