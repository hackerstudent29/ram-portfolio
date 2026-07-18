import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  Check,
  ArrowUpRight,
  Instagram,
  Send,
  MapPin,
  Copy,
} from "lucide-react";
import { Reveal } from "../components/site/Reveal";
import { FloatField, ChennaiClock } from "../components/site/ContactBits";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Ramanathan S." },
      {
        name: "description",
        content:
          "Send a postcard from the internet. Open for freelance, weird ideas, and long conversations about backend.",
      },
      { property: "og:title", content: "Contact — Ramanathan S." },
      {
        property: "og:description",
        content: "Say hi. I answer emails between coffees.",
      },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const channels = [
  {
    label: "Email",
    handle: "ramanathanb86@gmail.com",
    short: "ramanathanb86@gmail.com",
    href: "mailto:ramanathanb86@gmail.com",
    icon: Mail,
    tag: "primary",
  },
  {
    label: "Phone",
    handle: "+91 95141 54110",
    short: "+91 95141 54110",
    href: "tel:+919514154110",
    icon: Phone,
    tag: "urgent",
  },
  {
    label: "GitHub",
    handle: "@hackerstudent29",
    short: "@hackerstudent29",
    href: "https://github.com/hackerstudent29",
    icon: Github,
    tag: "code",
    external: true,
  },
  {
    label: "LinkedIn",
    handle: "ramanathan-s-it",
    short: "ramanathan-s-it",
    href: "https://www.linkedin.com/in/ramanathan-s-it",
    icon: Linkedin,
    tag: "work",
    external: true,
  },
  {
    label: "Instagram",
    handle: "@ramzendrum",
    short: "@ramzendrum",
    href: "https://www.instagram.com/ramzendrum?igsh=MTNsM2pmOXlkeHFvdA==",
    icon: Instagram,
    tag: "life",
    external: true,
  },
] as const;

/* ============= Rotating stamp seal ============= */
function StampSeal() {
  const text = "· SENT WITH INTENT · CHENNAI 600042 · AIR MAIL ";
  return (
    <div className="relative h-24 w-24 md:h-32 md:w-32">
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <path
            id="seal-circle"
            d="M 100,100 m -78,0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0"
          />
        </defs>
        <text
          fontSize="15"
          fill="currentColor"
          className="font-mono uppercase tracking-[0.25em] text-foreground"
        >
          <textPath href="#seal-circle" startOffset="0">
            {text.repeat(2)}
          </textPath>
        </text>
      </motion.svg>
      <div className="absolute inset-6 flex items-center justify-center rounded-full border border-accent bg-accent/10 md:inset-8">
        <span className="font-display text-2xl italic text-accent md:text-3xl">
          R.
        </span>
      </div>
    </div>
  );
}

/* ============= Copy chip ============= */
function CopyChip({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        navigator.clipboard?.writeText(value);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1400);
      }}
      className="inline-flex items-center gap-1 rounded-full border border-border bg-background/60 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground transition hover:border-accent hover:text-accent"
      aria-label={`Copy ${value}`}
    >
      {copied ? <Check size={11} /> : <Copy size={11} />}
      {copied ? "copied" : "copy"}
    </button>
  );
}

function Contact() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [errorMsg, setErrorMsg] = useState<string>("");
  const heroRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const stampRot = useTransform(scrollYProgress, [0, 1], [-8, 14]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      message: String(fd.get("message") ?? "").trim(),
    };
    setState("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setErrorMsg(data.error ?? "Something broke on my side. Try again? 🙏");
        setState("error");
        return;
      }
      setState("sent");
      form.reset();
    } catch {
      setErrorMsg("Network error. The internet is having a moment.");
      setState("error");
    }
  }

  return (
    <>
      {/* ============= HERO — postcard header ============= */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-border bg-background"
      >
        {/* grid paper backdrop */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(to right, color-mix(in oklab, var(--foreground) 8%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--foreground) 8%, transparent) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage:
              "radial-gradient(ellipse at top, black 40%, transparent 85%)",
          }}
        />

        {/* corner metadata */}
        <div className="relative mx-auto max-w-7xl px-5 pt-28 md:px-10 md:pt-24">
          <Reveal>
            <div className="flex items-start justify-between gap-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                <p>PAR AVION · 001/∞</p>
                <p className="mt-1 text-foreground">TO: A HUMAN ON THE INTERNET</p>
              </div>
              <motion.div style={{ rotate: stampRot }} className="shrink-0">
                <StampSeal />
              </motion.div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <motion.h1
              style={{ y: titleY }}
              className="mt-10 font-display leading-[0.86] tracking-[-0.035em] text-balance"
            >
              <span className="block text-[clamp(3rem,15vw,10rem)]">
                Let's write
              </span>
              <span className="block text-[clamp(3rem,15vw,10rem)] italic text-accent">
                something back.
              </span>
            </motion.h1>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 grid grid-cols-1 items-end gap-6 md:mt-16 md:grid-cols-[1fr_auto]">
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                A postcard, a cold email, a 3AM voice note — I don't care what
                shape it takes. If it's real, I'll read it. If it's interesting,
                I'll reply. If it's{" "}
                <span className="italic text-foreground">weird</span>, I'll reply
                faster.
              </p>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5">
                  <MapPin size={11} /> Chennai · IN
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/60 bg-accent/10 px-3 py-1.5 text-accent">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>
                  Accepting mail
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* torn-edge divider */}
        <svg
          aria-hidden
          className="mt-16 block h-6 w-full text-border md:mt-24"
          viewBox="0 0 1440 24"
          preserveAspectRatio="none"
        >
          <path
            d="M0 12 L40 4 L80 16 L120 6 L160 18 L200 8 L240 14 L280 4 L320 18 L360 10 L400 20 L440 6 L480 16 L520 8 L560 18 L600 12 L640 4 L680 16 L720 8 L760 20 L800 10 L840 18 L880 6 L920 14 L960 8 L1000 20 L1040 12 L1080 4 L1120 16 L1160 6 L1200 18 L1240 10 L1280 20 L1320 8 L1360 16 L1400 6 L1440 12 L1440 24 L0 24 Z"
            fill="currentColor"
          />
        </svg>
      </section>

      {/* ============= MAIN: postcard + envelope ============= */}
      <section className="relative overflow-hidden bg-surface py-16 md:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 md:grid-cols-12 md:gap-10 md:px-10">
          {/* ============= LEFT: channels list ============= */}
          <div className="md:col-span-5">
            <div className="md:sticky md:top-28">
              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                <span className="h-px w-8 bg-border" />
                (01) Direct channels
              </div>
              <h2 className="mt-4 font-display text-[clamp(2.25rem,6vw,4rem)] leading-[0.95] tracking-[-0.02em]">
                Pick a{" "}
                <span className="italic text-accent">frequency</span>.
              </h2>
              <p className="mt-4 max-w-md text-sm text-muted-foreground md:text-base">
                Same human on every line. Reply speed varies by how much coffee
                is left.
              </p>

              <ul className="mt-8 flex flex-col divide-y divide-border border-y border-border">
                {channels.map((c, i) => {
                  const Icon = c.icon;
                  return (
                    <motion.li
                      key={c.label}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                      transition={{
                        duration: 0.5,
                        delay: i * 0.05,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <a
                        href={c.href}
                        target={"external" in c && c.external ? "_blank" : undefined}
                        rel={"external" in c && c.external ? "noopener noreferrer" : undefined}
                        className="group relative flex items-center gap-3 py-4 sm:gap-5 sm:py-5"
                      >
                        {/* number */}
                        <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground sm:inline-block sm:w-8">
                          0{i + 1}
                        </span>
                        {/* icon */}
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border bg-background transition-all group-hover:border-accent group-hover:bg-accent group-hover:text-background sm:h-11 sm:w-11">
                          <Icon size={16} strokeWidth={1.75} />
                        </span>
                        {/* content */}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline gap-2">
                            <p className="font-display text-lg leading-tight md:text-xl">
                              {c.label}
                            </p>
                            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                              /{c.tag}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate font-mono text-[11px] text-muted-foreground md:text-xs">
                            {c.short}
                          </p>
                        </div>
                        {/* actions */}
                        <div className="flex shrink-0 items-center gap-2">
                          <div className="hidden sm:block">
                            <CopyChip value={c.handle} />
                          </div>
                          <ArrowUpRight
                            size={18}
                            className="text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                          />
                        </div>
                        {/* hover underline */}
                        <motion.span
                          aria-hidden
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-accent"
                          initial={{ scaleX: 0 }}
                          whileHover={{ scaleX: 1 }}
                        />
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-8">
                <ChennaiClock />
              </div>
            </div>
          </div>

          {/* ============= RIGHT: postcard form ============= */}
          <div className="md:col-span-7">
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              <span className="h-px w-8 bg-border" />
              (02) Write the postcard
            </div>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,6vw,4rem)] leading-[0.95] tracking-[-0.02em]">
              Say it in your{" "}
              <span className="italic text-accent">words</span>.
            </h2>

            <motion.div
              initial={{ opacity: 0, y: 30, rotate: -0.6 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative mt-8"
            >
              {/* paper stack shadow layers */}
              <div
                aria-hidden
                className="absolute inset-0 translate-x-2 translate-y-2 rounded-2xl border border-border bg-background/40"
              />
              <div
                aria-hidden
                className="absolute inset-0 translate-x-1 translate-y-1 rounded-2xl border border-border bg-background/60"
              />

              {/* postcard */}
              <div className="relative overflow-hidden rounded-2xl border-2 border-dashed border-border bg-background shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)]">
                {/* postmark */}
                <div className="pointer-events-none absolute -right-4 -top-4 rotate-[8deg] md:-right-6 md:-top-6">
                  <div className="relative rounded-full border-2 border-accent/60 bg-background/80 px-4 py-2 backdrop-blur">
                    <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-accent md:text-[10px]">
                      RAM · POST · 2026
                    </p>
                  </div>
                </div>

                {/* header row */}
                <div className="flex items-center justify-between border-b border-dashed border-border px-5 py-3.5 md:px-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    From: <span className="text-foreground">you</span>
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    To: <span className="text-foreground">Ramanathan</span>
                  </p>
                </div>

                <div className="p-5 md:p-8">
                  <AnimatePresence mode="wait">
                    {state !== "sent" ? (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, y: -20 }}
                        onSubmit={onSubmit}
                        className="space-y-6"
                      >
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                          <FloatField
                            label="Your name / alias"
                            name="name"
                            required
                          />
                          <FloatField
                            label="Return address (email)"
                            name="email"
                            type="email"
                            required
                          />
                        </div>
                        <FloatField
                          label="The message"
                          name="message"
                          as="textarea"
                          required
                        />

                        <div className="flex flex-col-reverse items-stretch gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                            Delivery: 24–48h · IST
                          </p>
                          <button
                            type="submit"
                            disabled={state === "sending"}
                            className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-foreground px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.28em] text-background transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
                          >
                            <span className="absolute inset-0 -translate-x-full bg-accent transition-transform duration-500 group-hover:translate-x-0" />
                            <span className="relative flex items-center gap-2 transition-colors group-hover:text-background">
                              {state === "sending" ? "Posting…" : "Post it"}
                              <Send
                                size={13}
                                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              />
                            </span>
                          </button>
                        </div>

                        {state === "error" && errorMsg ? (
                          <p className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                            {errorMsg}
                          </p>
                        ) : null}
                      </motion.form>
                    ) : (
                      <motion.div
                        key="sent"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="relative flex flex-col items-start gap-6 py-6"
                      >
                        {/* delivered stamp */}
                        <motion.div
                          initial={{ scale: 0, rotate: -25 }}
                          animate={{ scale: 1, rotate: -12 }}
                          transition={{
                            delay: 0.2,
                            type: "spring",
                            stiffness: 200,
                          }}
                          className="absolute right-0 top-0 rounded-md border-2 border-accent px-3 py-1.5"
                        >
                          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
                            Delivered ✓
                          </p>
                        </motion.div>

                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{
                            delay: 0.1,
                            type: "spring",
                            stiffness: 220,
                          }}
                          className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground"
                        >
                          <Check size={22} />
                        </motion.span>
                        <div>
                          <p className="font-display text-3xl md:text-4xl">
                            Your postcard is{" "}
                            <span className="italic text-accent">in flight</span>.
                          </p>
                          <p className="mt-3 max-w-md text-sm text-muted-foreground md:text-base">
                            I'll write back from Chennai. Probably with too many
                            commas.
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============= Sign-off ============= */}
      <section className="relative overflow-hidden border-t border-border bg-background">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-16">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                End of transmission
              </p>
              <h3 className="mt-4 font-display text-[clamp(2.5rem,9vw,7rem)] leading-[0.9] tracking-[-0.03em]">
                Until <span className="italic text-accent">then</span>.
              </h3>
            </div>
            <p className="max-w-xs text-sm text-muted-foreground">
              Signed,
              <br />
              <span className="font-display text-2xl italic text-foreground">
                Ramanathan
              </span>
              <br />
              Chennai, 4/vii/2026
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
