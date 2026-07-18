import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import { useRef } from "react";
import { projects } from "../../lib/projects";

/**
 * Wall of Work — a journey map:
 * Projects rendered as location pins along a hand-drawn road that draws
 * itself as you scroll. Each pin drops in, pulses, and reveals a small
 * card with the project title.
 */
export function GraffitiShowcase() {
  const items = projects.slice(0, 6);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Draw the road as scroll progresses
  const pathLength = useTransform(scrollYProgress, [0.05, 0.75], [0, 1]);

  // Alternate pin positions to create a winding road
  const positions = [
    { x: 12, y: 8 },
    { x: 68, y: 20 },
    { x: 20, y: 38 },
    { x: 78, y: 55 },
    { x: 30, y: 74 },
    { x: 72, y: 90 },
  ];

  return (
    <section className="relative overflow-hidden border-t border-border bg-surface/40">
      {/* Graffiti backdrop */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.95, rotate: -6 }}
        whileInView={{ opacity: 0.9, scale: 1, rotate: -4 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute -left-6 top-8 select-none font-graffiti text-[22vw] leading-none text-accent/10 md:top-16"
        style={{ WebkitTextStroke: "1px color-mix(in oklab, var(--accent) 30%, transparent)" }}
      >
        WALL
      </motion.div>

      <div className="relative mx-auto max-w-5xl px-6 py-24 md:px-10 md:py-24">
        <div className="mb-16 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              (07) — Wall of work · scroll to unfold
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.5rem,9vw,6rem)] leading-[0.95] tracking-tight text-balance">
              A little road trip through the{" "}
              <span className="italic text-accent">chaos</span>.
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground md:col-span-4">
            Six pins on a hand-drawn route. Each one teleports you straight to
            that project's dossier — because "scroll for another five minutes"
            is not a UX I want on my conscience.
          </p>
        </div>

        {/* Map canvas */}
        <div
          ref={containerRef}
          className="relative mx-auto w-full"
          style={{ aspectRatio: "3 / 4", maxWidth: "900px" }}
        >
          {/* Faint grid backdrop */}
          <div
            aria-hidden
            className="absolute inset-0 rounded-3xl border border-border"
            style={{
              backgroundImage: `
                linear-gradient(color-mix(in oklab, var(--foreground) 4%, transparent) 1px, transparent 1px),
                linear-gradient(90deg, color-mix(in oklab, var(--foreground) 4%, transparent) 1px, transparent 1px)
              `,
              backgroundSize: "40px 40px",
            }}
          />

          {/* The road — SVG path that draws on scroll */}
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden
          >
            {/* Ghost path */}
            <path
              d={roadPath(positions)}
              fill="none"
              stroke="color-mix(in oklab, var(--foreground) 10%, transparent)"
              strokeWidth="0.4"
              strokeDasharray="1.2 1.2"
              vectorEffect="non-scaling-stroke"
            />
            {/* Animated highlight */}
            <motion.path
              d={roadPath(positions)}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="0.9"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength, filter: "drop-shadow(0 0 4px color-mix(in oklab, var(--accent) 40%, transparent))" }}
            />
          </svg>

          {/* Pins */}
          {items.map((p, i) => {
            const pos = positions[i];
            return (
              <Pin
                key={p.slug}
                pos={pos}
                index={i}
                scrollYProgress={scrollYProgress}
                slug={p.slug}
                number={p.number}
                title={p.title}
                tagline={p.tagline}
                badge={p.badges[0]}
                align={pos.x > 50 ? "left" : "right"}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* Cubic-Bezier road connecting each point */
function roadPath(pts: { x: number; y: number }[]) {
  if (!pts.length) return "";
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const p0 = pts[i - 1];
    const p1 = pts[i];
    const cx1 = p0.x;
    const cy1 = (p0.y + p1.y) / 2;
    const cx2 = p1.x;
    const cy2 = (p0.y + p1.y) / 2;
    d += ` C ${cx1} ${cy1}, ${cx2} ${cy2}, ${p1.x} ${p1.y}`;
  }
  return d;
}

function Pin({
  pos,
  index,
  scrollYProgress,
  slug,
  number,
  title,
  tagline,
  badge,
  align,
}: {
  pos: { x: number; y: number };
  index: number;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  slug: string;
  number: string;
  title: string;
  tagline: string;
  badge: string;
  align: "left" | "right";
}) {
  const start = 0.05 + index * 0.11;
  const end = 0.15 + index * 0.11;
  const y = useTransform(scrollYProgress, [start, end], [-60, 0]);
  const opacity = useTransform(scrollYProgress, [start, (start + end) / 2, end], [0, 1, 1]);
  const scale = useTransform(scrollYProgress, [start, (start + end) / 2, end], [0.5, 1.15, 1]);
  const rotate = useTransform(scrollYProgress, [start, end], [-12, 0]);

  return (
    <motion.div
      style={{
        position: "absolute",
        left: `${pos.x}%`,
        top: `${pos.y}%`,
        y,
        opacity,
        scale,
        rotate,
      }}
      className="-translate-x-1/2 -translate-y-1/2"
    >
      <Link
        to="/work"
        hash={slug}
        className="group relative flex flex-col items-center"
      >
        {/* Double pulse ring */}
        <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <motion.span
            className="absolute inset-0 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/30"
            animate={{ scale: [1, 2.4], opacity: [0.7, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut", delay: index * 0.15 }}
          />
          <motion.span
            className="absolute inset-0 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20"
            animate={{ scale: [1, 3.2], opacity: [0.5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut", delay: index * 0.15 + 0.6 }}
          />
        </span>

        {/* Pin marker */}
        <motion.span
          whileHover={{ scale: 1.2, y: -3 }}
          transition={{ type: "spring", stiffness: 380, damping: 18 }}
          className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-accent bg-background shadow-[0_8px_24px_-6px_color-mix(in_oklab,var(--accent)_50%,transparent)]"
        >
          <MapPin size={16} className="text-accent" fill="currentColor" />
        </motion.span>
        <span className="absolute -bottom-1 h-2 w-2 rounded-full bg-accent/40 blur-[2px]" />

        {/* Card */}
        <div
          className={`absolute top-1/2 -translate-y-1/2 hidden md:block ${
            align === "right" ? "left-12" : "right-12"
          }`}
        >
          <motion.div
            initial={{ opacity: 0, x: align === "right" ? -10 : 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-[240px] rounded-xl border border-border bg-background/95 p-4 backdrop-blur transition-colors group-hover:border-accent"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
                {number} · {badge}
              </span>
              <ArrowUpRight size={14} className="text-muted-foreground transition-colors group-hover:text-accent" />
            </div>
            <p className="mt-2 font-display text-xl leading-tight transition-colors group-hover:text-accent">
              {title}
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground line-clamp-2">
              {tagline}
            </p>
          </motion.div>
        </div>

        {/* Mobile inline label */}
        <div className="mt-2 md:hidden">
          <p className="whitespace-nowrap rounded-full border border-border bg-background/90 px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest text-foreground backdrop-blur">
            {number} · {title}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
