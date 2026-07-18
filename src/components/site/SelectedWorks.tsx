import { motion, useReducedMotion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../../lib/projects";
import { TiltCard } from "./HomeSections";

/**
 * Selected Works — small, varied cards with different entrance animations.
 * Compact grid, each card shows title + one-liner + top 3 techs. Click
 * jumps into the full case study.
 */
export function SelectedWorks() {
  const customProjects = [
    {
      ...projects.find((p) => p.slug === "lorin-rag")!,
      homeTitle: "RAG Chatbot",
      homeSubtitle: "Lorin AI",
    },
    {
      ...projects.find((p) => p.slug === "listen-zenify")!,
      homeTitle: "Music Management System",
      homeSubtitle: "Listen Zenify",
    },
    {
      ...projects.find((p) => p.slug === "zendrum-booking")!,
      homeTitle: "Event & Turf Booking System",
      homeSubtitle: "ZenDrum Booking",
    },
    {
      ...projects.find((p) => p.slug === "smart-hostel")!,
      homeTitle: "Zen Hostel",
      homeSubtitle: "Smart Hostel Management System",
    },
  ];
  
  const reduced = useReducedMotion();

  // Each card gets its own entrance animation flavor
  const entrances = [
    { initial: { opacity: 0, y: 40, rotate: -1.5 }, animate: { opacity: 1, y: 0, rotate: 0 } },
    { initial: { opacity: 0, x: 40 }, animate: { opacity: 1, x: 0 } },
    { initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 } },
    { initial: { opacity: 0, y: -30, rotate: 1.5 }, animate: { opacity: 1, y: 0, rotate: 0 } },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 md:gap-5 lg:gap-6">
      {customProjects.map((p, i) => {
        const e = entrances[i % entrances.length];
        return (
          <motion.div
            key={p.slug}
            initial={reduced ? {} : e.initial}
            whileInView={reduced ? {} : e.animate}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.06 }}
            className="group"
          >
            <Link
              to="/work"
              hash={p.slug}
              className="block h-full"
            >
              <TiltCard className="h-full">
                <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-5 transition-all duration-500 hover:border-accent hover:shadow-[0_20px_60px_-30px_color-mix(in_oklab,var(--accent)_50%,transparent)] md:p-6" style={{ transform: "translateZ(0)" }}>
                {/* Poster tile */}
                <div
                  aria-hidden
                  className="relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-xl border border-border"
                  style={{
                    background: `
                      radial-gradient(circle at ${25 + i * 15}% ${35 + i * 8}%, color-mix(in oklab, var(--accent) 40%, transparent), transparent 55%),
                      linear-gradient(140deg, var(--surface-elevated), var(--background))
                    `,
                  }}
                >
                  <motion.span
                    className="absolute right-3 top-3 font-mono text-[10px] uppercase tracking-[0.3em] text-accent"
                  >
                    {p.number}
                  </motion.span>
                  <span className="absolute inset-0 flex items-center justify-center font-display text-[4rem] leading-none text-foreground/8 md:text-[5rem]">
                    {p.number}
                  </span>
                  <motion.span
                    aria-hidden
                    className="absolute inset-0"
                    initial={{ x: "-100%" }}
                    whileInView={{ x: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1], delay: 0.3 + i * 0.1 }}
                    style={{
                      background:
                        "linear-gradient(105deg, transparent 40%, color-mix(in oklab, var(--accent) 25%, transparent) 50%, transparent 60%)",
                    }}
                  />
                </div>

                {/* Meta row */}
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  <span>{p.timeline ?? "recent"}</span>
                  <span className="text-accent">{p.badges[0]}</span>
                </div>

                <h3 className="mt-3 font-display text-2xl leading-[1] text-foreground transition-colors group-hover:text-accent md:text-3xl">
                  {p.homeTitle}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-snug text-muted-foreground">
                  {p.homeSubtitle}
                </p>

                {/* Tech chips */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.stack.slice(0, 3).map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-border px-2 py-0.5 text-[10px] uppercase tracking-wide text-muted-foreground"
                    >
                      {s}
                    </span>
                  ))}
                  {p.stack.length > 3 && (
                    <span className="rounded-full border border-dashed border-border px-2 py-0.5 text-[10px] uppercase tracking-wide text-muted-foreground">
                      +{p.stack.length - 3}
                    </span>
                  )}
                </div>

                {/* Read cue */}
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs uppercase tracking-[0.25em] text-muted-foreground transition-colors group-hover:text-accent">
                  <span>View Project</span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </div>
              </article>
              </TiltCard>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
