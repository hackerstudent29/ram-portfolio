import { Link, useRouterState } from "@tanstack/react-router";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { to: "/", label: "Index" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const prevPath = useRef<string | null>(null);
  const popRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  // Peek-hint animation: when arriving at "/" from another route,
  // briefly open + close the 3-dot menu so visitors notice there's more.
  useEffect(() => {
    const prev = prevPath.current;
    prevPath.current = pathname;
    if (prev === null) return; // don't fire on initial mount (splash covers)
    if (pathname === "/" && prev !== "/") {
      const t1 = window.setTimeout(() => setOpen(true), 320);
      const t2 = window.setTimeout(() => setOpen(false), 1320);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }
  }, [pathname]);

  // Close on Escape + outside click
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (
        popRef.current &&
        !popRef.current.contains(t) &&
        btnRef.current &&
        !btnRef.current.contains(t)
      ) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-[70] h-px origin-left bg-accent"
      />
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5 md:px-10 md:py-8">
          <Link
            to="/"
            className="group relative font-display text-xl leading-none tracking-tight md:text-2xl"
            onClick={() => setOpen(false)}
            aria-label="Ramanathan — home"
          >
            <span className="relative inline-flex">
              {"Ramanathan".split("").map((ch, i) => (
                <motion.span
                  key={i}
                  className="relative inline-block"
                  style={{ transformOrigin: "50% 100%", willChange: "transform, opacity" }}
                  initial={{ y: "60%", opacity: 0, rotateX: -90 }}
                  animate={{ y: 0, opacity: 1, rotateX: 0 }}
                  transition={{
                    delay: 0.05 * i + 0.1,
                    type: "spring",
                    stiffness: 260,
                    damping: 16,
                  }}
                  whileHover={{
                    y: [-2, -8, 0],
                    color: "var(--color-accent)",
                    transition: { duration: 0.5 },
                  }}
                >
                  {ch}
                </motion.span>
              ))}
            </span>
            <span
              aria-hidden
              className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
            />
          </Link>

          <nav className="hidden items-center gap-1 rounded-full border border-border bg-background/60 px-2 py-1.5 backdrop-blur-md md:flex">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                className="rounded-full px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-foreground data-[status=active]:text-background"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 text-sm text-foreground"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Open to work
            </Link>
            <ThemeToggle />
          </div>

          {/* Mobile: theme + hamburger trigger */}
          <div className="relative flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              ref={btnRef}
              aria-label="Toggle menu"
              aria-expanded={open}
              aria-haspopup="menu"
              onClick={() => setOpen((o) => !o)}
              className="relative z-[65] inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/70 backdrop-blur-md"
            >
              <span className="sr-only">Menu</span>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <motion.line
                  x1="2" x2="16" y1="6" y2="6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  animate={open ? { rotate: 45, y1: 9, y2: 9 } : { rotate: 0, y1: 6, y2: 6 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: "9px 9px" }}
                />
                <motion.line
                  x1="2" x2="16" y1="9" y2="9"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.25 }}
                  style={{ transformOrigin: "9px 9px" }}
                />
                <motion.line
                  x1="2" x2="16" y1="12" y2="12"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  animate={open ? { rotate: -45, y1: 9, y2: 9 } : { rotate: 0, y1: 12, y2: 12 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: "9px 9px" }}
                />
              </svg>
            </button>

            {/* Edgeless notification-style menu — anchored to top-right, no card/border */}
            <AnimatePresence>
              {open && (
                <motion.div
                  ref={popRef}
                  key="popover"
                  role="menu"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="fixed right-4 top-[64px] z-[60] w-[min(84vw,300px)]"
                  style={{ transformOrigin: "top right" }}
                >
                  {/* soft accent halo bleeding from the trigger corner */}
                  <motion.span
                    aria-hidden
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: 0.5, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.4 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="pointer-events-none absolute -right-6 -top-6 h-40 w-40 rounded-full blur-3xl"
                    style={{
                      background:
                        "radial-gradient(circle, color-mix(in oklab, var(--accent) 45%, transparent), transparent 70%)",
                    }}
                  />

                  <motion.ul
                    className="relative flex flex-col items-end gap-3 text-right"
                    initial="closed"
                    animate="open"
                    exit="closed"
                    variants={{
                      open: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
                      closed: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
                    }}
                  >
                    {links.map((l) => (
                      <motion.li
                        key={l.to}
                        variants={{
                          closed: { opacity: 0, x: 24 },
                          open: { opacity: 1, x: 0 },
                        }}
                        style={{ willChange: "transform, opacity" }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <Link
                          to={l.to}
                          onClick={() => setOpen(false)}
                          activeOptions={{ exact: l.to === "/" }}
                          className="group inline-flex items-baseline font-display text-3xl leading-none tracking-tight text-foreground data-[status=active]:italic data-[status=active]:text-accent"
                          role="menuitem"
                          style={{
                            textShadow:
                              "0 1px 12px color-mix(in oklab, var(--background) 70%, transparent)",
                          }}
                        >
                          <span className="relative">
                            <span className="transition-colors duration-300 group-hover:text-accent">
                              {l.label}
                            </span>
                            <span
                              aria-hidden
                              className="absolute -bottom-1 right-0 h-[2px] w-0 bg-accent transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full"
                            />
                          </span>
                        </Link>
                      </motion.li>
                    ))}
                  </motion.ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>
    </>
  );
}
