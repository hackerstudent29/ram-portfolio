import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform, useScroll, AnimatePresence } from "framer-motion";

/* ============================================================
   TypeCycle — cycles through a list of role/labels with a
   typewriter caret. Used for the About hero.
   ============================================================ */
export function TypeCycle({
  words,
  className,
  typeSpeed = 55,
  hold = 1400,
}: {
  words: string[];
  className?: string;
  typeSpeed?: number;
  hold?: number;
}) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[i % words.length];
    if (!deleting && text === current) {
      const t = setTimeout(() => setDeleting(true), hold);
      return () => clearTimeout(t);
    }
    if (deleting && text === "") {
      setDeleting(false);
      setI((v) => (v + 1) % words.length);
      return;
    }
    const t = setTimeout(
      () =>
        setText((v) =>
          deleting ? current.slice(0, v.length - 1) : current.slice(0, v.length + 1),
        ),
      deleting ? typeSpeed / 1.6 : typeSpeed,
    );
    return () => clearTimeout(t);
  }, [text, deleting, i, words, typeSpeed, hold]);

  return (
    <span className={`${className ?? ""} inline-block whitespace-nowrap align-baseline`}>
      {text}
      <span className="ml-0.5 inline-block w-[0.08em] animate-pulse bg-current align-baseline" style={{ height: "1em" }} />
    </span>
  );

}

/* ============================================================
   PolaroidStack — three stacked polaroid-style photos that
   fan out on hover. Way friendlier than a bare portrait.
   ============================================================ */
export function PolaroidStack({
  src,
  alt,
  caption = "Chennai · 2026",
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  const [hovered, setHovered] = useState(false);
  const cards = [
    { rot: -8, x: -16, y: 8, tag: "01" },
    { rot: 4, x: 8, y: -4, tag: "02" },
    { rot: -2, x: 0, y: 0, tag: "03" },
  ];
  const fanned = [
    { rot: -12, x: -60, y: 20 },
    { rot: 10, x: 60, y: 10 },
    { rot: -2, x: 0, y: -8 },
  ];

  return (
    <div
      className="relative mx-auto flex aspect-[4/5] w-full max-w-[380px] items-center justify-center"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={() => setHovered((v) => !v)}
    >
      {cards.map((c, idx) => {
        const target = hovered ? fanned[idx] : c;
        return (
          <motion.div
            key={idx}
            animate={{ rotate: target.rot, x: target.x, y: target.y }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: idx * 0.04 }}
            className="absolute inset-0"
            style={{ zIndex: idx + 1 }}
          >
            <div className="h-full w-full rounded-sm bg-background p-2.5 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.45)] ring-1 ring-border">
              <div
                className="relative h-[86%] w-full overflow-hidden rounded-sm bg-surface"
                style={{
                  backgroundImage: `url(${src})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  filter: idx === 2 ? "none" : "grayscale(100%) contrast(1.05)",
                }}
                aria-label={alt}
              >
                <span className="absolute right-2 top-2 rounded-full bg-background/70 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.2em] text-muted-foreground backdrop-blur">
                  {c.tag}
                </span>
              </div>
              <p className="mt-2 text-center font-display text-[11px] italic text-muted-foreground">
                {idx === 2 ? caption : idx === 1 ? "coffee no. 3" : "please clap"}
              </p>
            </div>
          </motion.div>
        );
      })}
      <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        {hovered ? "☞ let them breathe" : "hover to fan them out"}
      </span>
    </div>
  );
}

/* ============================================================
   HobbyFlip — 3D flip cards. Front shows title + icon,
   back shows the punchline.
   ============================================================ */
export function HobbyFlip({
  items,
}: {
  items: { icon: React.ComponentType<{ size?: number; className?: string }>; title: string; front: string; back: string }[];
}) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {items.map((h, i) => {
        const Icon = h.icon;
        return (
          <motion.div
            key={h.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.55, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="group perspective-[1200px]"
          >
            <div className="relative h-56 w-full [transform-style:preserve-3d] transition-transform duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:[transform:rotateY(180deg)]">
              {/* Front */}
              <div className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-border bg-background p-6 [backface-visibility:hidden]">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-accent/5 text-accent">
                  <Icon size={18} />
                </span>
                <div>
                  <h3 className="font-display text-2xl">{h.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{h.front}</p>
                </div>
                <p className="text-right text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                  hover · the punchline →
                </p>
              </div>
              {/* Back */}
              <div className="absolute inset-0 flex flex-col justify-center rounded-2xl border border-accent bg-accent p-6 text-background [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <p className="font-display text-lg italic leading-snug md:text-xl">
                  "{h.back}"
                </p>
                <span className="mt-4 font-mono text-[10px] uppercase tracking-[0.3em] opacity-70">
                  — Ram, allegedly
                </span>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

/* ============================================================
   LanguageBars — animated width bars that fill on scroll into
   view. Level text is a joke on purpose.
   ============================================================ */
export function LanguageBars({
  langs,
}: {
  langs: { name: string; level: string; pct: number; joke: string }[];
}) {
  return (
    <ul className="space-y-8">
      {langs.map((l, i) => (
        <motion.li
          key={l.name}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 0.6, delay: i * 0.08 }}
        >
          <div className="flex items-baseline justify-between gap-4">
            <span className="font-display text-2xl md:text-4xl">{l.name}</span>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {l.pct}%
            </span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{l.level}</p>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-border">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${l.pct}%` }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 1.4, delay: 0.15 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="h-full rounded-full bg-accent"
            />
          </div>
          <p className="mt-2 text-xs italic text-muted-foreground">{l.joke}</p>
        </motion.li>
      ))}
    </ul>
  );
}

/* ============================================================
   SkillOrbits — floating chip cloud. Each chip drifts gently
   and jiggles toward the cursor on hover.
   ============================================================ */
export function SkillOrbits({ skills }: { skills: string[] }) {
  return (
    <div className="relative flex flex-wrap items-center justify-center gap-3">
      {skills.map((s, i) => (
        <OrbitChip key={s} label={s} delay={i * 0.05} />
      ))}
    </div>
  );
}

function OrbitChip({ label, delay }: { label: string; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 200, damping: 18 });
  const y = useSpring(my, { stiffness: 200, damping: 18 });

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.4);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.4);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, scale: 0.7 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x, y }}
      className="cursor-default select-none rounded-full border border-border bg-surface/60 px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] text-foreground/80 backdrop-blur transition-colors hover:border-accent hover:text-accent"
    >
      {label}
    </motion.span>
  );
}

/* ============================================================
   Chronology — sticky year on left, content on right. Feels
   like flipping through a scrapbook.
   ============================================================ */
type Chapter = {
  year: string;
  title: string;
  body: ReactNode;
  ctas?: { label: string; href: string }[];
};

export function Chronology({ chapters }: { chapters: Chapter[] }) {
  return (
    <div className="mt-8 border-t border-border">
      {chapters.map((c, i) => (
        <motion.div
          key={c.year + c.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="group grid grid-cols-1 gap-6 border-b border-border py-12 transition-colors duration-500 hover:bg-surface/30 md:grid-cols-12 md:gap-10 md:px-6"
        >
          <div className="md:col-span-4 lg:col-span-3">
            <span className="font-display text-2xl text-muted-foreground transition-colors duration-500 group-hover:text-accent md:text-3xl">
              {c.year}
            </span>
          </div>
          <div className="md:col-span-8 lg:col-span-9">
            <h3 className="font-display text-2xl leading-tight text-foreground md:text-4xl">
              {c.title}
            </h3>
            <div className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
              {c.body}
            </div>
            {c.ctas && c.ctas.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-3">
                {c.ctas.map((cta) => (
                  <a
                    key={cta.label}
                    href={cta.href}
                    // Use target="_self" as per the user's previous constraint for PDFs
                    target="_self"
                    className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs uppercase tracking-[0.2em] text-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    {cta.label} <span className="text-[10px]">↗</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* ============================================================
   NowPlaying — a fake "now playing" widget that swaps every
   few seconds. Small, playful, adds personality.
   ============================================================ */
export function NowPlaying({
  items,
}: {
  items: { label: string; value: string }[];
}) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % items.length), 3200);
    return () => clearInterval(t);
  }, [items.length]);
  const c = items[i];
  return (
    <div className="inline-flex max-w-full items-center gap-3 rounded-full border border-border bg-surface/60 px-4 py-2 backdrop-blur">
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
      </span>
      <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        {c.label}
      </span>
      <span className="relative min-w-0 flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.span
            key={c.value}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35 }}
            className="block truncate whitespace-nowrap text-sm text-foreground"
          >
            {c.value}
          </motion.span>
        </AnimatePresence>
      </span>

    </div>
  );
}
