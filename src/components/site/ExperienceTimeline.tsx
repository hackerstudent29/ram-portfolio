import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Briefcase, Plus, Minus } from "lucide-react";

export type ExperienceEntry = {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
};

/**
 * Scroll-driven vertical timeline. A progress line "draws" itself as
 * the user scrolls through the section, and each entry is an accordion
 * so the section stays compact and scannable.
 */
export function ExperienceTimeline({ entries }: { entries: ExperienceEntry[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 30%"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ol ref={ref} className="relative pl-8 md:pl-12">
      {/* Base rail */}
      <span
        aria-hidden
        className="absolute left-0 top-0 h-full w-px bg-border"
      />
      {/* Progress line */}
      <motion.span
        aria-hidden
        style={{ scaleY, willChange: "transform" }}
        className="absolute left-0 top-0 h-full w-px origin-top bg-accent"
      />

      {entries.map((e, i) => {
        const isOpen = open === i;
        return (
          <motion.li
            key={e.company}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative pb-10 last:pb-0"
          >
            <span className="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-full border border-accent bg-background md:-left-[49px]">
              <Briefcase size={10} className="text-accent" />
            </span>

            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="group w-full text-left"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {e.period}
              </p>
              <div className="mt-2 flex items-start justify-between gap-4">
                <h3 className="font-display text-2xl leading-tight transition-colors group-hover:text-accent md:text-4xl">
                  {e.role}
                </h3>
                <span className="mt-1 shrink-0 rounded-full border border-border p-1.5 text-muted-foreground transition-colors group-hover:border-accent group-hover:text-accent">
                  {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground md:text-base">
                {e.company} · {e.location}
              </p>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <ul className="mt-4 max-w-2xl space-y-2 text-sm leading-relaxed text-foreground/80 md:text-base">
                    {e.bullets.map((b) => (
                      <li key={b} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.li>
        );
      })}
    </ol>
  );
}
