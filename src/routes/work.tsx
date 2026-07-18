import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { useRef } from "react";
import { projects, type Project } from "../lib/projects";
import { Reveal } from "../components/site/Reveal";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "The Archive — Ramanathan S." },
      { name: "description", content: "Six full-stack builds — real-time booking, AI music, 3D interfaces, edge-deployed venue booking, RAG assistants, and role-based hostel management." },
      { property: "og:title", content: "The Archive — Ramanathan S." },
      { property: "og:description", content: "Full-stack, real-time, 3D, and AI-driven products by Ramanathan S." },
      { property: "og:url", content: "/work" },
    ],
    links: [{ rel: "canonical", href: "/work" }],
  }),
  component: Work,
});

/* ------------------------------------------------------------------ */
/*  RevealChunk                                                        */
/*  Scroll-scrubbed fade+slide for any block. Uses a window inside     */
/*  the parent section's scrollYProgress so blocks reveal in order     */
/*  when scrolling down and hide again when scrolling back up.         */
/* ------------------------------------------------------------------ */
function RevealChunk({
  progress,
  start,
  end,
  reduced,
  children,
  className = "",
  from = "up",
}: {
  progress: MotionValue<number>;
  start: number;
  end: number;
  reduced: boolean | null;
  children: React.ReactNode;
  className?: string;
  from?: "up" | "left" | "right" | "scale";
}) {
  const getInitial = () => {
    switch (from) {
      case "up": return { opacity: 0, y: 28, filter: "blur(6px)" };
      case "left": return { opacity: 0, x: -30, filter: "blur(6px)" };
      case "right": return { opacity: 0, x: 30, filter: "blur(6px)" };
      case "scale": return { opacity: 0, scale: 0.94, filter: "blur(6px)" };
    }
  };

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial={getInitial()}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  FeatureLine                                                        */
/* ------------------------------------------------------------------ */
function FeatureLine({
  progress,
  index,
  total,
  text,
  reduced,
}: {
  progress: MotionValue<number>;
  index: number;
  total: number;
  text: string;
  reduced: boolean | null;
}) {
  // Features live in the middle of the scroll window (0.36 → 0.58)
  const span = 0.22 / total;
  const start = 0.36 + index * span;
  const end = start + span + 0.05;

  if (reduced) {
    return (
      <li className="grid grid-cols-[auto_1fr] gap-4 border-t border-border pt-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="text-sm leading-relaxed text-foreground/85">{text}</span>
      </li>
    );
  }

  return (
    <motion.li
      initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="grid grid-cols-[auto_1fr] gap-4 border-t border-border pt-4"
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="text-sm leading-relaxed text-foreground/85">{text}</span>
    </motion.li>
  );
}

/* ------------------------------------------------------------------ */
/*  ProjectSection                                                     */
/* ------------------------------------------------------------------ */
function ProjectSection({ p, index }: { p: Project; index: number }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Progress ring at top-right of the card
  const ringDash = useTransform(scrollYProgress, [0.15, 0.85], [283, 0]);

  // Graffiti backdrop — shows FIRST (before the card), then drifts out
  const graffOpacity = useTransform(
    scrollYProgress,
    [0.0, 0.14, 0.38, 0.62],
    [0, 0.22, 0.22, 0]
  );
  const graffY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const graffScale = useTransform(scrollYProgress, [0, 0.2], [1.15, 1]);
  const graffRotate = index % 2 === 0 ? -4 : 3;

  const feats = p.highlightFeatures.slice(0, 4);
  const tiltDir = index % 2 === 0 ? "left" : "right";
  const graffTitle = p.title.toUpperCase();
  const isEven = index % 2 === 0;

  return (
    <section
      ref={ref}
      id={p.slug}
      className="relative scroll-mt-32 overflow-x-clip py-24 md:py-32"
    >
      {/* Graffiti wordmark — full project name, wet-marker style */}
      {!reduced && (
        <motion.div
          aria-hidden
          style={{ opacity: graffOpacity, y: graffY, scale: graffScale }}
          className="pointer-events-none absolute inset-x-0 top-[14vh] flex justify-center"
        >
          <span
            style={{
              transform: `rotate(${graffRotate}deg)`,
              WebkitTextStroke: "1.5px color-mix(in oklab, var(--accent) 35%, transparent)",
              letterSpacing: "-0.04em",
            }}
            className="select-none whitespace-nowrap font-graffiti-wet leading-none text-accent/15 text-[clamp(4rem,18vw,16rem)]"
          >
            {graffTitle}
          </span>
        </motion.div>
      )}
      {!reduced && (
        <motion.span
          aria-hidden
          style={{
            opacity: graffOpacity,
            y: useTransform(scrollYProgress, [0, 1], [-40, 100]),
            rotate: -graffRotate * 2,
            WebkitTextStroke: "1px color-mix(in oklab, var(--accent) 20%, transparent)",
          }}
          className={`pointer-events-none absolute bottom-[6vh] select-none font-graffiti leading-none text-accent/[0.1] ${
            index % 2 === 0 ? "right-[-2vw]" : "left-[-2vw]"
          } text-[14vw] md:text-[10vw]`}
        >
          №{p.number}
        </motion.span>
      )}

      <div className="relative z-10">
        <article className="mx-auto w-full max-w-6xl px-5 md:px-10">
          <div className="grid grid-cols-12 items-start gap-12 md:gap-16">
            {/* Plate + meta */}
            <div className={`col-span-12 md:col-span-5 ${isEven ? "" : "md:order-last"}`}>
              <RevealChunk progress={scrollYProgress} start={0.18} end={0.28} reduced={reduced} from={tiltDir}>
                <div className="mb-4 flex items-center justify-between">
                  <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-accent">
                    Entry {p.number}
                  </p>
                  {/* progress ring */}
                  <div className="relative h-10 w-10">
                    <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                      <circle cx="50" cy="50" r="45" fill="none" stroke="var(--border)" strokeWidth="4" />
                      <motion.circle
                        cx="50" cy="50" r="45" fill="none"
                        stroke="var(--accent)" strokeWidth="4" strokeLinecap="round"
                        strokeDasharray={283}
                        style={reduced ? undefined : { strokeDashoffset: ringDash }}
                      />
                    </svg>
                    <span className="absolute inset-0 grid place-items-center font-mono text-[9px] uppercase tracking-[0.15em] text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              </RevealChunk>

              <RevealChunk progress={scrollYProgress} start={0.20} end={0.32} reduced={reduced} from="scale">
                <div
                  className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border"
                  style={{
                    background: `
                      radial-gradient(circle at ${25 + index * 8}% 25%, color-mix(in oklab, var(--accent) 50%, transparent), transparent 60%),
                      radial-gradient(circle at 80% ${70 - index * 4}%, color-mix(in oklab, var(--foreground) 12%, transparent), transparent 65%),
                      linear-gradient(${130 + index * 15}deg, var(--surface-elevated), var(--background))
                    `,
                  }}
                >
                  <div className="absolute inset-0 flex items-end justify-between p-6 md:p-8">
                    <p className="font-display text-[clamp(4rem,12vw,7rem)] leading-none text-foreground/12">
                      {p.number}
                    </p>
                    <span className="rounded-full border border-accent/50 bg-background/40 px-3 py-1 text-[9px] uppercase tracking-[0.3em] text-accent backdrop-blur">
                      Plate {p.number}
                    </span>
                  </div>
                </div>
              </RevealChunk>

              <RevealChunk progress={scrollYProgress} start={0.26} end={0.36} reduced={reduced} from="up">
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.badges.map((b) => (
                    <span
                      key={b}
                      className="rounded-full border border-accent/40 bg-background/60 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.2em] text-accent"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </RevealChunk>
            </div>

            {/* Copy */}
            <div className="col-span-12 min-w-0 md:col-span-7">
              <RevealChunk progress={scrollYProgress} start={0.20} end={0.30} reduced={reduced} from={tiltDir === "left" ? "right" : "left"}>
                <h2 className="font-display leading-[0.95] tracking-tight text-[clamp(2rem,8vw,4rem)] md:text-4xl break-words">
                  {p.title}
                </h2>
              </RevealChunk>

              <RevealChunk progress={scrollYProgress} start={0.24} end={0.34} reduced={reduced}>
                <p className="mt-3 font-display text-base italic text-muted-foreground md:text-lg break-words hyphens-auto">
                  {p.tagline}
                </p>
              </RevealChunk>

              <RevealChunk progress={scrollYProgress} start={0.28} end={0.40} reduced={reduced}>
                <p className="mt-6 break-words hyphens-auto text-sm leading-relaxed text-foreground/85 md:text-base">
                  {p.description}
                </p>
              </RevealChunk>

              {/* Scroll-scrubbed feature reveal */}
              <ol className="mt-8 space-y-4">
                {feats.map((f, k) => (
                  <FeatureLine
                    key={f}
                    progress={scrollYProgress}
                    index={k}
                    total={feats.length}
                    text={f}
                    reduced={reduced}
                  />
                ))}
              </ol>

              {p.role && (
                <RevealChunk progress={scrollYProgress} start={0.60} end={0.68} reduced={reduced}>
                  <p className="mt-8 border-l-2 border-accent/40 pl-4 text-xs leading-relaxed text-muted-foreground">
                    <span className="mr-2 font-mono uppercase tracking-[0.25em] text-accent">
                      Role
                    </span>
                    {p.role}
                  </p>
                </RevealChunk>
              )}

              <RevealChunk progress={scrollYProgress} start={0.64} end={0.72} reduced={reduced}>
                <div className="mt-6 min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    Built with
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <li
                        key={s}
                        className="max-w-full break-words rounded-full border border-border bg-background/60 px-2.5 py-1 text-[11px] text-foreground/80"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealChunk>

              <RevealChunk progress={scrollYProgress} start={0.68} end={0.76} reduced={reduced} from="scale">
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-neo">
                    Visit live <ExternalLink size={14} />
                  </a>
                  <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    <Github size={14} /> Source
                  </a>
                </div>
              </RevealChunk>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Work page                                                          */
/* ------------------------------------------------------------------ */
function Work() {
  // Global progress bar across all projects
  const wrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });
  const barX = useTransform(scrollYProgress, [0, 1], ["-100%", "0%"]);

  return (
    <div className="overflow-x-clip">
      {/* Masthead */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 pt-32 pb-16 md:px-10 md:pt-28 md:pb-16">
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <p className="text-[10px] uppercase tracking-[0.4em] text-accent">
                Index — Vol. I
              </p>
              <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
                2024 — 2026 · {projects.length} entries
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-8 font-display text-[clamp(2.25rem,10vw,9rem)] leading-[0.9] tracking-[-0.03em] text-balance break-words">
              Selected <span className="italic text-accent">works,</span>
              <br />
              unfolded by scroll.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Just scroll. Each project surfaces as you approach it.
              No clicks, no tabs, no fuss.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Global scroll progress */}
      <div className="sticky top-0 z-40 h-[2px] w-full bg-transparent">
        <motion.div
          style={{ x: barX }}
          className="h-full w-full origin-left bg-accent"
        />
      </div>

      {/* Projects as scroll-driven sections */}
      <div ref={wrapRef} className="pb-24 pt-8 md:pt-12">
        {projects.map((p, i) => (
          <ProjectSection key={p.slug} p={p} index={i} />
        ))}
      </div>

      {/* Colophon */}
      <section>
        <div className="mx-auto max-w-6xl px-6 py-32 text-center md:px-10 md:py-40">
          <Reveal direction="scale">
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
              — End of index —
            </p>
            <h2 className="mt-6 font-display text-5xl leading-[0.95] md:text-4xl">
              The next entry could be{" "}
              <span className="italic text-accent">yours.</span>
            </h2>
            <Link to="/contact" className="btn-neo mt-10">
              Commission a build <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
