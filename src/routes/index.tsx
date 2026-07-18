import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowDown, MapPin, Sparkles, Circle } from "lucide-react";
import { WordReveal } from "../components/site/WordReveal";
import { Reveal } from "../components/site/Reveal";
import { DualMarquee, StatsBento, CapabilitiesGrid } from "../components/site/HomeSections";
import { IndianFlag } from "../components/site/IndianFlag";
import { ScrollPhoto } from "../components/site/ScrollPhoto";
import { SelectedWorks } from "../components/site/SelectedWorks";
import { SectionProgressDots } from "../components/site/SectionProgressDots";
import { WordScrollReveal } from "../components/site/WordScrollReveal";
import { ExperienceTimeline } from "../components/site/ExperienceTimeline";
import { Magnetic } from "../components/site/Magnetic";
import { SectionPeek } from "../components/site/SectionPeek";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ramanathan S. — Java Backend Developer | Portfolio" },
      {
        name: "description",
        content:
          "Ramanathan S. — Java backend developer (Spring Boot, Postgres, React). B.Tech IT 2027. Open to remote internships and full-time roles.",
      },
      { property: "og:title", content: "Ramanathan S. — Java Backend Developer" },
      { property: "og:description", content: "Java + Spring Boot backend developer. Portfolio, selected work, and experience." },
      { property: "og:url", content: "/" },
    ],
  }),
  component: Index,
});

function GraffitiWatermark({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const fontClass = "font-graffiti-wet";
  return (
    <motion.span
      aria-hidden
      initial={{ opacity: 0, scale: 0.9, y: 24, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 0.9, y: 24, filter: "blur(8px)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px", amount: 0.15 }}
      transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      className={`pointer-events-none absolute select-none leading-none text-accent/10 ${fontClass} ${className}`}
      style={{ WebkitTextStroke: "1px color-mix(in oklab, var(--accent) 25%, transparent)" }}
    >
      {text}
    </motion.span>
  );
}

const TRUST_STACK = [
  "Java",
  "Spring Boot",
  "PostgreSQL",
  "React",
  "TypeScript",
  "Node.js",
  "Docker",
  "AWS",
];

const EXPERIENCE = [
  {
    role: "Backend Development Intern",
    company: "CodeAlpha",
    location: "Remote",
    period: "Jul 2026 — Aug 2026",
    bullets: [
      "Designed REST APIs and data models for a production-grade service.",
      "Focused on clean server architecture, validation, and error handling.",
    ],
  },
  {
    role: "Java Full-Stack Intern",
    company: "Apollo Computer Education Ltd",
    location: "Chennai",
    period: "Jan 2026",
    bullets: [
      "Built full-stack modules with Spring Boot, JPA, and Postgres.",
      "Translated whiteboard specs into deployable services in a month.",
    ],
  },
];

function Index() {
  const reduced = useReducedMotion();
  const time = new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  });

  return (
    <>
      <SectionProgressDots
        items={[
          { id: "hero", label: "Intro" },
          { id: "about", label: "About" },
          { id: "work", label: "Work" },
          { id: "stats", label: "Stats" },
          { id: "experience", label: "Experience" },
          { id: "capabilities", label: "Skills" },
          { id: "cta", label: "Contact" },
        ]}
      />

      {/* ============= 1. HERO ============= */}
      <section id="hero" className="grain relative min-h-screen overflow-hidden px-5 pt-28 md:px-10 md:pt-36">
        <GraffitiWatermark text="RAM" className="left-[-3vw] top-[10vh] text-[30vw] rotate-[-6deg]" />
        <GraffitiWatermark text="2026" className="right-[-2vw] bottom-[6vh] text-[14vw] rotate-[4deg] text-accent/[0.06]" />

        {!reduced && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -right-40 top-20 h-[520px] w-[520px] rounded-full blur-[130px]"
            style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--accent) 22%, transparent), transparent 70%)" }}
            animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
        )}

        <div className="relative mx-auto mb-10 flex w-full max-w-7xl items-center justify-between text-[10px] uppercase tracking-[0.35em] text-muted-foreground md:mb-16">
          <span className="flex items-center gap-2">
            <Circle size={6} className="fill-accent text-accent" />
            Available · Q1 2026
          </span>
          <span className="hidden md:inline-flex items-center gap-2">
            <MapPin size={11} className="text-accent" />
            Chennai · IST {time}
          </span>
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-12 gap-6 md:gap-10">
          <aside className="col-span-12 md:col-span-1 hidden md:flex flex-col items-start gap-4 pt-2">
            <span className="rotate-180 text-[10px] uppercase tracking-[0.4em] text-muted-foreground" style={{ writingMode: "vertical-rl" }}>
              Portfolio — Vol. 03
            </span>
          </aside>

          <div className="col-span-12 md:col-span-7">
            <p className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              <span className="h-px w-8 bg-accent" />
              Java Backend Developer · Portfolio
            </p>

            <h1 className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.9] tracking-[-0.03em] text-balance break-words">
              <WordReveal text="Ramanathan S." />
              <span className="block italic text-accent text-[clamp(1.1rem,3vw,2rem)] mt-3 tracking-[-0.02em]">
                I build reliable Java backends and full-stack products.
              </span>
            </h1>

            <Reveal direction="up" delay={0.5}>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-foreground/80 md:text-lg">
                B.Tech IT student (2027) from Chennai. I focus on clean APIs,
                Spring Boot services, and shipping real, useful things — with
                a soft spot for interfaces that feel considered.
              </p>
            </Reveal>

            <Reveal direction="up" delay={0.7} className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.35}>
                <a href="/ramanathan-resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-neo group">
                  Download Resume
                  <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>
              <Magnetic strength={0.25}>
                <Link to="/work" className="btn-ghost">See my work</Link>
              </Magnetic>
              <Magnetic strength={0.25}>
                <Link to="/contact" className="btn-ghost">Get in touch</Link>
              </Magnetic>
            </Reveal>
          </div>

          {/* Right — portrait card */}
          <div className="col-span-12 md:col-span-3 md:col-start-10">
            <div className="relative">
              <ScrollPhoto
                src="/ram-profile.jpeg"
                alt="Portrait of Ramanathan S."
                className="shadow-2xl"
                waitForScroll
              >
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    B.Tech IT · 3rd Year · Chennai
                  </p>
                  <p className="mt-1 flex items-center gap-2 font-display text-lg text-foreground">
                    Ramanathan S. <IndianFlag size={14} />
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                    <Sparkles size={11} className="text-accent" />
                    Chennai · Open to remote
                  </p>
                </div>
              </ScrollPhoto>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="absolute -left-6 top-8 hidden rotate-[-6deg] rounded-full border border-accent/40 bg-background/80 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-accent backdrop-blur md:block"
              >
                ★ Open to remote
              </motion.div>
            </div>
          </div>
        </div>

        <div className="relative mx-auto mt-16 flex w-full max-w-7xl items-end justify-between pb-10 md:mt-24">
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 1 }}
            className="flex items-center gap-3 text-[10px] uppercase tracking-[0.35em] text-muted-foreground"
          >
            <ArrowDown size={14} className="animate-bounce" />
            Scroll for the details
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 1 }}
            className="hidden text-right font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:block"
          >
            © MMXXVI — Ramanathan S.
          </motion.p>
        </div>
        <SectionPeek nextLabel="About" />
      </section>

      {/* ============= 2. TRUST BAR ============= */}
      <section className="relative border-y border-border bg-surface/60">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 md:flex-row md:items-center md:justify-between md:gap-8 md:px-10">
          <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-muted-foreground md:gap-3 md:text-xs">
            <span className="rounded-full border border-border px-3 py-1 text-foreground/80">B.Tech IT · 2027</span>
            <span className="rounded-full border border-accent/40 bg-accent/5 px-3 py-1 text-accent">Open to internships</span>
            <span className="hidden rounded-full border border-border px-3 py-1 text-foreground/80 sm:inline">Remote-friendly</span>
          </div>
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-muted-foreground md:justify-end md:text-sm">
            {TRUST_STACK.map((t, i) => (
              <li key={t} className="flex items-center gap-3">
                <span className="text-foreground/80">{t}</span>
                {i < TRUST_STACK.length - 1 && <span className="text-accent/50">·</span>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============= 3. ABOUT (condensed) ============= */}
      <section id="about" className="relative overflow-hidden border-t border-border">
        <GraffitiWatermark text="CRAFT" className="left-4 top-8 text-[22vw] rotate-[-4deg]" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-16">
          <div className="grid gap-10 md:grid-cols-12">
            <Reveal direction="left" className="md:col-span-3">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                (01) — About
              </p>
            </Reveal>
            <div className="md:col-span-9">
              <WordScrollReveal className="font-display text-2xl leading-[1.25] text-balance md:text-4xl">
                {[
                  "I care about the ",
                  <span key="a" className="italic text-accent">bones</span>,
                  " of software — clear APIs, honest data models, and code the next person can read at 2 AM. Design and motion are the finish; architecture is what holds it up.",
                ]}
              </WordScrollReveal>
              <Reveal direction="up" delay={0.15}>
                <Link to="/about" className="mt-8 inline-block accent-underline text-sm uppercase tracking-[0.25em]">
                  Read the full story →
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
        <SectionPeek nextLabel="Selected Work" className="pb-2" />
      </section>
      <DualMarquee
        top={["Java Backend", "Spring Boot", "PostgreSQL", "React", "TypeScript"]}
        bottom={["Real-time", "AI Products", "Design Engineering", "Docker", "AWS", "Node.js"]}
      />

      {/* ============= 5. SELECTED WORK ============= */}
      <section id="work" className="relative overflow-hidden border-t border-border">
        <GraffitiWatermark text="WORKS" className="right-[-2vw] top-16 text-[20vw] rotate-[5deg]" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-20">
          <div className="mb-12 grid gap-6 md:mb-14 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <Reveal direction="left" className="min-w-0">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                (02) — Selected Work
              </p>
              <h2 className="mt-4 font-display text-5xl leading-[0.95] md:text-5xl">
                Projects with <span className="italic text-accent">real impact</span>.
              </h2>
              <p className="mt-4 max-w-md text-sm text-muted-foreground">
                What each one solves, the stack it runs on, and why it shipped.
              </p>
            </Reveal>
            <Reveal direction="right">
              <Link to="/work" className="hidden accent-underline text-sm uppercase tracking-[0.25em] md:inline-block">
                Full archive →
              </Link>
            </Reveal>
          </div>

          <SelectedWorks />

          <div className="mt-14 flex justify-center md:hidden">
            <Link to="/work" className="btn-ghost">View full archive <ArrowUpRight size={14} /></Link>
          </div>
        </div>
      </section>

      {/* ============= 6. STATS ============= */}
      <section id="stats">
        <StatsBento />
      </section>

      {/* ============= 7. EXPERIENCE TIMELINE ============= */}
      <section id="experience" className="relative overflow-hidden border-t border-border bg-surface/40">
        <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-20">
          <div className="mb-14 grid gap-6 md:mb-16 md:grid-cols-12">
            <Reveal direction="left" className="md:col-span-4">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                (04) — Experience
              </p>
              <h2 className="mt-4 font-display text-5xl leading-[0.95] md:text-4xl">
                Where I've <span className="italic text-accent">shipped</span>.
              </h2>
            </Reveal>
            <Reveal direction="right" className="md:col-span-8">
              <p className="max-w-xl text-sm text-muted-foreground md:text-base">
                Internships focused on Java backend and full-stack delivery. Tap
                a role to expand. Full details, certificates, and offer letters
                live on the About page.
              </p>
              <Link to="/about" className="mt-4 inline-block accent-underline text-xs uppercase tracking-[0.25em]">
                See education & certificates →
              </Link>
            </Reveal>
          </div>

          <ExperienceTimeline entries={EXPERIENCE} />
        </div>
      </section>

      {/* ============= 8. CAPABILITIES ============= */}
      <section id="capabilities">
        <CapabilitiesGrid />
      </section>

      {/* ============= 9. CTA ============= */}
      <section id="cta" className="relative overflow-hidden border-t border-border">
        <GraffitiWatermark text="BUILD" className="right-[-1vw] bottom-4 text-[22vw] rotate-[3deg]" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 text-center md:px-10 md:py-24">
          <Reveal direction="scale">
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">— Your turn —</p>
          </Reveal>
          <Reveal direction="up" delay={0.1}>
            <h2 className="mt-6 font-display text-5xl leading-[0.95] md:text-5xl">
              Got a project <span className="italic text-accent">in mind?</span>
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.2}>
            <div className="mt-12 inline-block">
              <div className="cta-glow inline-block rounded-full">
                <Link
                  to="/contact"
                  className="btn-neo relative inline-flex items-center gap-2 rounded-full"
                >
                  Let's talk <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
