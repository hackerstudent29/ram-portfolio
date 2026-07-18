import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";

/* ============= 1. Live Chennai clock ============= */
export function ChennaiClock() {
  const [now, setNow] = useState<Date>(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  const parts = fmt.formatToParts(now);
  const hh = parts.find((p) => p.type === "hour")?.value ?? "00";
  const mm = parts.find((p) => p.type === "minute")?.value ?? "00";
  const ss = parts.find((p) => p.type === "second")?.value ?? "00";
  const hour = parseInt(hh, 10);
  const vibe =
    hour < 5
      ? "probably remixing"
      : hour < 9
        ? "just brewed coffee"
        : hour < 13
          ? "in flow"
          : hour < 17
            ? "post-lunch focus"
            : hour < 21
              ? "shipping something"
              : "night-owl mode";

  return (
    <div className="rounded-2xl border border-border bg-background/70 p-5 backdrop-blur">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        <span>Chennai · IST</span>
        <span className="flex items-center gap-1.5">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          live
        </span>
      </div>
      <div className="mt-3 flex items-baseline gap-1 font-display text-5xl tracking-tight md:text-4xl">
        <TickerNum value={hh} />
        <span className="text-muted-foreground">:</span>
        <TickerNum value={mm} />
        <span className="text-muted-foreground/60 text-3xl md:text-4xl">:{ss}</span>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        Local mode → <span className="text-foreground">{vibe}</span>.
      </p>
    </div>
  );
}

function TickerNum({ value }: { value: string }) {
  return (
    <span className="inline-flex overflow-hidden">
      {value.split("").map((d, i) => (
        <AnimatePresence key={i} mode="popLayout" initial={false}>
          <motion.span
            key={d + i}
            initial={{ y: "60%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-60%", opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="inline-block tabular-nums"
          >
            {d}
          </motion.span>
        </AnimatePresence>
      ))}
    </span>
  );
}

/* ============= 2. Response-time dial ============= */
export function ResponseDial({ hours = 24 }: { hours?: number }) {
  const pct = Math.min(hours / 48, 1); // 48h max scale
  const angle = -90 + pct * 180; // -90 → 90
  return (
    <div className="relative flex items-center gap-5 rounded-2xl border border-border bg-background/70 p-5 backdrop-blur">
      <div className="relative h-20 w-20 shrink-0">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          <circle
            cx="50" cy="50" r="42"
            fill="none"
            stroke="color-mix(in oklab, var(--foreground) 12%, transparent)"
            strokeWidth="6"
            strokeDasharray="132 400"
          />
          <motion.circle
            cx="50" cy="50" r="42"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="132 400"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: pct }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
        <motion.div
          className="absolute left-1/2 top-1/2 h-8 w-[2px] origin-bottom -translate-x-1/2 -translate-y-full bg-accent"
          initial={{ rotate: -90 }}
          whileInView={{ rotate: angle }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Reply meter
        </p>
        <p className="mt-1 font-display text-3xl leading-none">
          ≤ {hours}<span className="text-accent">h</span>
        </p>
        <p className="mt-1.5 text-xs text-muted-foreground">
          Usually way sooner. Sometimes suspiciously fast.
        </p>
      </div>
    </div>
  );
}

/* ============= 3. Tilt card wrapper ============= */
export function TiltCard({
  children,
  className = "",
  max = 12,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const gx = useSpring(useMotionValue(50), { stiffness: 120, damping: 20 });
  const gy = useSpring(useMotionValue(50), { stiffness: 120, damping: 20 });
  const bg = useTransform(
    [gx, gy] as never,
    ([x, y]: number[]) =>
      `radial-gradient(220px circle at ${x}% ${y}%, color-mix(in oklab, var(--accent) 24%, transparent), transparent 60%)`
  );

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * max * 2);
    rx.set(-(py - 0.5) * max * 2);
    gx.set(px * 100);
    gy.set(py * 100);
  }
  function onLeave() {
    rx.set(0);
    ry.set(0);
    gx.set(50);
    gy.set(50);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      className={`relative ${className}`}
    >
      <motion.div
        aria-hidden
        style={{ background: bg }}
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
      />
      <div style={{ transform: "translateZ(30px)" }}>{children}</div>
    </motion.div>
  );
}

/* ============= 4. Floating-label field ============= */
export function FloatField({
  label,
  name,
  type = "text",
  as = "input",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  as?: "input" | "textarea";
  required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");
  const active = focused || value.length > 0;

  const common = {
    name,
    required,
    value,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValue(e.target.value),
    className:
      "w-full bg-transparent font-display text-xl outline-none placeholder:text-transparent",
  };

  return (
    <label className="relative block pt-6">
      <motion.span
        animate={{
          y: active ? 0 : 22,
          scale: active ? 1 : 1.4,
          color: focused ? "var(--accent)" : "var(--muted-foreground, #999)",
        }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
        style={{ transformOrigin: "left bottom" }}
        className="pointer-events-none absolute left-0 top-0 text-[10px] uppercase tracking-[0.3em]"
      >
        {label}
      </motion.span>
      {as === "textarea" ? (
        <textarea {...common} rows={4} className={`${common.className} resize-none py-3`} />
      ) : (
        <input {...common} type={type} className={`${common.className} py-3`} />
      )}
      <span className="absolute inset-x-0 bottom-0 h-px bg-border" />
      <motion.span
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-accent"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: focused ? 1 : 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      />
    </label>
  );
}

/* ============= 5. Marquee band ============= */
export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-border py-6">
      <motion.div
        className="flex whitespace-nowrap gap-10 font-display text-4xl md:text-4xl"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, ease: "linear", repeat: Infinity }}
      >
        {row.map((w, i) => (
          <span key={i} className={i % 2 ? "italic text-accent" : "text-foreground"}>
            {w} <span className="text-muted-foreground">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ============= 6. Magnetic send button ============= */
export function MagneticSend({
  children,
  disabled,
}: {
  children: React.ReactNode;
  disabled?: boolean;
}) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 18 });

  function onMove(e: React.MouseEvent<HTMLButtonElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.25);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.button
      ref={ref}
      type="submit"
      disabled={disabled}
      style={{ x, y }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="btn-neo w-fit disabled:opacity-60"
    >
      {children}
    </motion.button>
  );
}
