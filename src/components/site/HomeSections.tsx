import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { Plus, Minus, Code2, Layers, Sparkles, Zap, Cpu, Palette } from "lucide-react";

/* -------------------- Marquee -------------------- */
export function Marquee({
  items,
  reverse = false,
  size = "lg",
}: {
  items: string[];
  reverse?: boolean;
  size?: "sm" | "lg";
}) {
  const loop = [...items, ...items];
  const trackClass = reverse ? "marquee-track-reverse" : "marquee-track";
  const textSize =
    size === "sm"
      ? "text-2xl md:text-3xl"
      : "text-4xl md:text-4xl";
  return (
    <div className={`relative overflow-hidden py-6 ${size === "sm" ? "py-4" : "py-8"}`}>
      <div className={`${trackClass} flex w-max gap-14 whitespace-nowrap`}>
        {loop.map((item, i) => (
          <span key={i} className={`inline-flex items-center gap-14 font-display italic ${textSize}`}>
            <span className={size === "sm" ? "text-muted-foreground" : "text-foreground/80"}>{item}</span>
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function DualMarquee({ top, bottom }: { top: string[]; bottom: string[] }) {
  return (
    <section className="relative overflow-hidden border-y border-border bg-surface/60 py-4">
      <Marquee items={top} />
      <Marquee items={bottom} reverse size="sm" />
    </section>
  );
}

/* -------------------- Animated Counter -------------------- */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1600;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

export function StatsBento() {
  const stats = [
    { k: "6+", label: "Things I shipped", value: 6, suffix: "+" },
    {
      k: "20+",
      label: "Techs in the toolkit",
      value: 20,
      suffix: "+",
      expand: ["Java", "Spring", "Postgres", "React", "TS", "Node", "Docker", "AWS"],
    },
    { k: "7.75", label: "CGPA (and climbing)", value: 7, suffix: ".75" },
    { k: "∞", label: "Cups of coffee logged", value: 24, suffix: "/7" },
  ];
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-5xl px-6 py-24 md:px-10 md:py-20">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">(03) — Numbers, briefly</p>
            <h2 className="mt-4 font-display text-5xl md:text-5xl">
              Quiet <span className="italic text-accent">discipline</span>.
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">
            The receipts — grounded in shipping, not just talking about it. Hover the techs cell.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden bg-background p-8 transition-colors hover:bg-surface md:p-10"
            >
              <p className="font-display text-5xl md:text-5xl">
                <Counter to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">{s.label}</p>
              <span className="absolute right-6 top-6 h-2 w-2 rounded-full bg-accent opacity-40 transition-opacity group-hover:opacity-100" />

              {s.expand && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full overflow-hidden border-t border-accent/30 bg-background/95 p-4 opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="flex flex-wrap gap-1.5">
                    {s.expand.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-accent/40 px-2 py-0.5 text-[10px] uppercase tracking-wide text-accent"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- Spotlight Capabilities -------------------- */
export function CapabilitiesGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const items = [
    { icon: Code2, title: "Java Backend", desc: "Spring Boot, JPA, REST APIs, Postgres. My comfort zone — the kind of boring reliability that lets you sleep at night." },
    { icon: Zap, title: "Real-time Layers", desc: "WebSockets, Socket.IO, event streams. UIs that feel instant because the backend is quietly doing gymnastics." },
    { icon: Layers, title: "3D & Creative WebGL", desc: "React Three Fiber, MapLibre, custom shaders. Interfaces that behave more like objects than pages." },
    { icon: Cpu, title: "AI-driven Products", desc: "LLM orchestration, embeddings, RAG. Practical intelligence in the flow — no chatbot theatre." },
    { icon: Palette, title: "Design Engineering", desc: "Motion, typography, systems. I care where the pixel lands, and yes, I'll argue about kerning." },
    { icon: Sparkles, title: "Performance Obsession", desc: "Lighthouse 95+, careful budgets, code-split flows, edge-first delivery. Slow sites are a personal offence." },
  ];

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section className="border-t border-border bg-surface/40">
      <div className="mx-auto max-w-5xl px-6 py-24 md:px-10 md:py-20">
        <div className="mb-14 grid gap-6 md:grid-cols-12">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground md:col-span-4">
            (04) — Capabilities
          </p>
          <div className="md:col-span-8">
            <h2 className="font-display text-4xl md:text-4xl">
              A stack tuned for <span className="italic text-accent">systems that scale</span> and interfaces that feel alive.
            </h2>
          </div>
        </div>
        <div
          ref={ref}
          onMouseMove={onMove}
          className="spotlight relative grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3"
        >
          {items.map((it, i) => {
            const Icon = it.icon;
            return (
              <motion.div
                key={it.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="group relative bg-background p-8 transition-colors hover:bg-surface-elevated md:p-10"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-accent/40 bg-accent/5 text-accent transition-all duration-500 group-hover:rotate-[360deg] group-hover:scale-110 group-hover:border-accent group-hover:bg-accent group-hover:text-background">
                  <Icon size={20} />
                </span>
                <h3 className="mt-6 font-display text-2xl md:text-3xl">{it.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{it.desc}</p>
                <span className="mt-6 block h-px w-8 bg-accent transition-all duration-500 group-hover:w-16" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------- Process Timeline -------------------- */
export function ProcessTimeline() {
  const steps = [
    { n: "01", title: "Listen", body: "Understand the problem before touching the keyboard. Constraints, users, non-goals — the boring but crucial bits." },
    { n: "02", title: "Sketch", body: "Low-fi wireframes, data shapes, API contracts. Cheap to iterate on before code makes it expensive." },
    { n: "03", title: "Build", body: "Vertical slices, typed contracts, small deployable units. Ship it, watch it, learn from it." },
    { n: "04", title: "Refine", body: "Motion, micro-interactions, performance budgets. Polish until the product feels obvious — and then a bit more." },
  ];
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-5xl px-6 py-24 md:px-10 md:py-20">
        <div className="mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">(05) — How I actually work</p>
          <h2 className="mt-4 font-display text-5xl md:text-5xl">
            The <span className="italic text-accent">rhythm</span>.
          </h2>
        </div>
        <ol className="relative border-l border-border pl-8 md:pl-12">
          {steps.map((s, i) => (
            <motion.li
              key={s.n}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative pb-14 last:pb-0"
            >
              <span className="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-full border border-accent bg-background md:-left-[49px]">
                <span className="h-2 w-2 rounded-full bg-accent" />
              </span>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{s.n}</p>
              <h3 className="mt-2 font-display text-3xl md:text-5xl">{s.title}</h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
                {s.body}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* -------------------- FAQ Accordion -------------------- */
export function Faq() {
  const items = [
    { q: "What kind of projects do you take on?", a: "Java backend and full-stack web products with a design-forward bent — SaaS, real-time platforms, creative tooling, AI-driven flows. I can own the whole slice from Postgres to pixel, or slot into a team as the backend person who also cares about the UI." },
    { q: "Solo or with a team?", a: "Both, honestly. Shipped as a solo builder, shipped inside cross-functional teams. Clear ownership, tight feedback loops, low ceremony — I'm not the person who fills your calendar with meetings." },
    { q: "Remote or on-site?", a: "Based in Chennai. Fully remote-friendly across timezones. Occasional on-site kickoffs are welcome — I like putting faces to Slack handles." },
    { q: "What's your five-year plan?", a: "Honestly? Still buffering. Right now I'm focused on shipping real projects, learning things that scare me, and trying not to cry in production. The rest is vibes and immaculate error handling." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="border-t border-border bg-surface/40">
      <div className="mx-auto max-w-5xl px-6 py-24 md:px-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">(06) — FAQ</p>
            <h2 className="mt-4 font-display text-5xl md:text-4xl">
              Frequently <span className="italic text-accent">asked</span>.
            </h2>
          </div>
          <div className="md:col-span-8">
            <ul className="divide-y divide-border border-y border-border">
              {items.map((it, i) => {
                const isOpen = open === i;
                return (
                  <li key={it.q}>
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-accent"
                    >
                      <span className="font-display text-xl md:text-2xl">{it.q}</span>
                      <span className="shrink-0">
                        {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-10 text-sm leading-relaxed text-muted-foreground md:text-base">
                            {it.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------- Tilt card wrapper -------------------- */
export function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
