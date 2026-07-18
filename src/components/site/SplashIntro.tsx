import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { markSplashDone } from "../../lib/splash-gate";

const EASE = [0.85, 0, 0.15, 1] as const;
const TOTAL_MS = 4200;
const TAG_DUR = 3.6;

type Tag = {
  text: string;
  font: "font-graffiti" | "font-graffiti-wet" | "font-graffiti-shade";
  top: string;
  left: string;
  size: string;
  rotate: number;
  opacity: number;
  delay: number;
};

const TAGS: Tag[] = [
  { text: "HELLO",     font: "font-graffiti-shade", top: "4%",  left: "-2%",  size: "text-[22vw]",  rotate: -8,  opacity: 0.10, delay: 0.10 },
  { text: "CHENNAI",   font: "font-graffiti",       top: "18%", left: "42%",  size: "text-[14vw]",  rotate: 6,   opacity: 0.12, delay: 0.25 },
  { text: "ram",       font: "font-graffiti-wet",   top: "38%", left: "-4%",  size: "text-[18vw]",  rotate: -3,  opacity: 0.10, delay: 0.40 },
  { text: "CODE",      font: "font-graffiti-shade", top: "62%", left: "58%",  size: "text-[16vw]",  rotate: 8,   opacity: 0.08, delay: 0.55 },
  { text: "BUILD",     font: "font-graffiti",       top: "78%", left: "2%",   size: "text-[14vw]",  rotate: -5,  opacity: 0.10, delay: 0.70 },
  { text: "SHIP",      font: "font-graffiti-wet",   top: "8%",  left: "70%",  size: "text-[10vw]",  rotate: 12,  opacity: 0.12, delay: 0.85 },
  { text: "IST",       font: "font-graffiti-shade", top: "52%", left: "30%",  size: "text-[9vw]",   rotate: -10, opacity: 0.08, delay: 0.60 },
  { text: "BASS",      font: "font-graffiti",       top: "72%", left: "72%",  size: "text-[11vw]",  rotate: 3,   opacity: 0.10, delay: 0.75 },
  { text: "YO",        font: "font-graffiti-wet",   top: "30%", left: "80%",  size: "text-[13vw]",  rotate: -6,  opacity: 0.10, delay: 0.45 },
  { text: "MMXXVI",    font: "font-graffiti-shade", top: "88%", left: "40%",  size: "text-[8vw]",   rotate: 4,   opacity: 0.08, delay: 0.90 },
  { text: "FLOW",      font: "font-graffiti",       top: "48%", left: "-1%",  size: "text-[10vw]",  rotate: 10,  opacity: 0.09, delay: 0.35 },
  { text: "OK",        font: "font-graffiti-wet",   top: "-2%", left: "32%",  size: "text-[16vw]",  rotate: -12, opacity: 0.10, delay: 0.15 },
];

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

          {/* ============= Graffiti wall backdrop ============= */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {TAGS.map((tag, i) => (
              <motion.span
                key={i}
                className={`absolute select-none leading-none uppercase text-accent ${tag.font} ${tag.size}`}
                style={{
                  top: tag.top,
                  left: tag.left,
                  color: `color-mix(in oklab, var(--accent) ${Math.round(tag.opacity * 100)}%, transparent)`,
                  WebkitTextStroke:
                    "1px color-mix(in oklab, var(--foreground) 15%, transparent)",
                  transformOrigin: "center",
                }}
                initial={{ opacity: 0, scale: 0.85, rotate: tag.rotate - 4, filter: "blur(8px)" }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  scale: [0.85, 1, 1, 1.05],
                  rotate: tag.rotate,
                  filter: ["blur(8px)", "blur(0px)", "blur(0px)", "blur(6px)"],
                }}
                transition={{
                  duration: TAG_DUR,
                  ease: EASE,
                  times: [0, 0.12, 0.88, 1],
                  delay: tag.delay,
                }}
              >
                {tag.text}
              </motion.span>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="relative z-10 flex flex-col items-center"
          >
            <div className="overflow-hidden flex">
              {"RAMANATHAN S.".split("").map((char, i) => (
                <motion.h1
                  key={i}
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, ease: EASE, delay: i * 0.04 }}
                  className="font-display text-[clamp(2.5rem,7vw,5rem)] leading-none text-foreground text-center"
                >
                  {char === " " ? "\u00A0" : char}
                </motion.h1>
              ))}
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
