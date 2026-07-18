import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  MapPin,
  ArrowUpRight,
  Music2,
  Coffee,
  Languages,
  BookOpen,
  Headphones,
  Sparkles,
} from "lucide-react";
import profileAsset from "../assets/ramanathan-profile.png.asset.json";

import { IndianFlag } from "../components/site/IndianFlag";
import { Reveal } from "../components/site/Reveal";
import { WordReveal } from "../components/site/WordReveal";
import { Magnetic } from "../components/site/Magnetic";
import {
  TypeCycle,
  PolaroidStack,
  HobbyFlip,
  LanguageBars,
  SkillOrbits,
  Chronology,
  NowPlaying,
} from "../components/site/AboutBits";
import { Timeline } from "../components/site/Timeline";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Ramanathan S." },
      {
        name: "description",
        content:
          "Java backend dev from Chennai. Remixer, Tamil-history nerd, and reigning champion of talking to my laptop.",
      },
      { property: "og:title", content: "About — Ramanathan S." },
      {
        property: "og:description",
        content:
          "The origin story, the receipts, and the truly unhinged hobbies of one Chennai-based backend developer.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

/* ---------- copy ---------- */

const roles = [
  "Java dev.",
  "overthinker.",
  "remix gremlin.",
  "naming nerd.",
  "coffee addict.",
];


const hobbies = [
  {
    icon: Music2,
    title: "Remixing",
    front: "Chopping other people's genius until my laptop begs for mercy.",
    back: "If a track slaps, I will absolutely dissect it at 2 AM and pretend that's productive.",
  },
  {
    icon: Headphones,
    title: "Music, unhinged",
    front: "Carnatic mornings. Lo-fi work. Berlin techno at midnight.",
    back: "My Spotify Wrapped looks like a personality disorder and I refuse to seek help.",
  },
  {
    icon: Languages,
    title: "Naming things",
    front: "The hardest problem in computer science, and I take it personally.",
    back: "Will spend twenty minutes choosing between `user` and `customer`, then rename it twice anyway.",
  },
  {
    icon: BookOpen,
    title: "Tamil history",
    front: "The Cholas ran blue-water navies while others lost to plumbing.",
    back: "Corner me at dinner and I will absolutely explain maritime trade routes uninvited.",
  },
  {
    icon: Coffee,
    title: "Filter coffee",
    front: "Scientifically observable correlation with clean commits.",
    back: "Peer review pending. Funding declined. Sample size: me.",
  },
  {
    icon: Sparkles,
    title: "Fixing UI at 3 AM",
    front: "Nothing personal, that padding was just… offensive.",
    back: "Sleep is a construct. That one pixel, however, is very real.",
  },
];

const langs = [
  {
    name: "Tamil",
    level: "Native. My brain's default runtime.",
    pct: 100,
    joke: "Also my mom's preferred debugging language.",
  },
  {
    name: "English",
    level: "Professional working proficiency.",
    pct: 70,
    joke: "Fluent enough to be sarcastic in it. That's the real benchmark.",
  },
  {
    name: "German",
    level: "A1 and climbing — slowly, stubbornly.",
    pct: 30,
    joke: "Currently at 'Entschuldigung, ich verstehe nicht' with alarming confidence.",
  },
];


const stack = [
  "Java",
  "Spring Boot",
  "TypeScript",
  "React",
  "Node.js",
  "PostgreSQL",
  "REST APIs",
  "JWT",
  "Docker",
  "AWS",
  "Next.js",
  "Framer Motion",
  "Git",
  "Postman",
];

const nowPlaying = [
  { label: "Playing", value: "unnamed.wav" },
  { label: "Learning", value: "looking busy" },
  { label: "Reading", value: "Ponniyin Selvan" },
  { label: "Shipping", value: "Spring side-quest" },
  { label: "Drinking", value: "filter coffee" },
];


function Watermark({
  text,
  className = "",
  variant = "spray",
}: {
  text: string;
  className?: string;
  variant?: "spray" | "wet" | "shade";
}) {
  const fontClass =
    variant === "wet"
      ? "font-graffiti-wet"
      : variant === "shade"
        ? "font-graffiti-shade"
        : "font-graffiti";
  return (
    <motion.span
      aria-hidden
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px", amount: 0.15 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`pointer-events-none absolute select-none leading-none text-accent/10 ${fontClass} ${className}`}
      style={{
        WebkitTextStroke: "1px color-mix(in oklab, var(--accent) 25%, transparent)",
        willChange: "transform, opacity",
      }}
    >
      {text}
    </motion.span>

  );
}

function About() {
  return (
    <>
      {/* ============= HERO ============= */}
      <section className="relative overflow-hidden border-b border-border">
        <Watermark
          text="HALLO"
          variant="shade"
          className="left-[-2vw] top-24 text-[24vw] rotate-[-4deg]"
        />
        <Watermark
          text="RAM"
          variant="wet"
          className="right-[-1vw] bottom-8 text-[18vw] rotate-[6deg]"
        />

        <div className="relative mx-auto max-w-7xl px-6 pt-36 pb-16 md:px-10 md:pt-32 md:pb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            About · fair warning, it's mostly me talking about me
          </p>

          <h1 className="mt-6 font-display text-[clamp(2.5rem,10vw,9rem)] leading-[0.88] tracking-[-0.03em] text-balance break-words">
            Hi, I'm <span className="italic text-accent">Ram</span> —
            <br />
            <span className="text-foreground">a </span>
            <TypeCycle words={roles} className="text-accent" />
          </h1>

          <div className="mt-14 grid grid-cols-12 gap-6 md:mt-20 md:gap-10">
            <div className="col-span-12 md:col-span-7 md:order-2">
              <div className="font-display text-xl leading-[1.35] text-balance md:text-3xl">
                <WordReveal text="I build " delay={0} stagger={0.04} />
                <WordReveal text="Java backends " className="italic text-accent" delay={2 * 0.04} stagger={0.04} />
                <WordReveal text="out of Chennai and treat a well-named variable like a small personal victory. If the schema is clean and the bassline is fat, that's basically my love language." delay={4 * 0.04} stagger={0.04} />
              </div>

              <Reveal direction="up" delay={0.15}>
                <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                  Nobody handed me a Spring Boot manual at birth — I slid into
                  this through music. One day I was chopping samples, the next
                  I was arguing with an audio buffer about its life choices,
                  and somewhere in that spiral I discovered stack traces are
                  just remixes with worse cover art. Never really left.
                </p>
              </Reveal>

              <Reveal direction="up" delay={0.25}>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                  These days I'm a third-year B.Tech IT student pretending
                  deadlines are suggestions and shipping side projects like
                  they owe me money. The long-term plan is a masters in
                  Germany; the short-term plan is one more commit before I
                  cave and open Duolingo.
                </p>
              </Reveal>


              <Reveal direction="up" delay={0.35}>
                <div className="mt-8 flex flex-wrap gap-2.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-muted-foreground">
                    <IndianFlag size={14} /> Based in Chennai
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-muted-foreground">
                    <MapPin size={12} className="text-accent" /> Will
                    rename your variables without asking
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-muted-foreground">
                    <Sparkles size={12} className="text-accent" /> Emotionally
                    attached to clean code
                  </span>
                </div>
              </Reveal>

              <Reveal direction="up" delay={0.45}>
                <div className="mt-8">
                  <NowPlaying items={nowPlaying} />
                </div>
              </Reveal>
            </div>

            <div className="col-span-12 md:col-span-5 md:order-1">
              <PolaroidStack
                src="/ram-profile.jpeg"
                alt="Portrait of Ramanathan S."
                caption="Ram · Chennai · 2026"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============= ORIGIN STORY ============= */}
      <section className="relative overflow-hidden border-b border-border bg-surface">
        <Watermark
          text="STORY"
          variant="wet"
          className="right-[-1vw] top-8 text-[20vw] rotate-[4deg]"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-20">
          <div className="grid grid-cols-12 gap-6">
            <motion.p 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-10%" }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.12 } },
              }}
              className="col-span-12 flex flex-wrap gap-[0.4em] md:col-span-3 text-xs uppercase tracking-[0.3em] text-muted-foreground h-fit"
            >
              {["(01)", "—", "origin", "story"].map((word, i) => (
                <motion.span
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </motion.p>
            <div className="col-span-12 space-y-6 md:col-span-9">
              <Reveal>
                <p className="font-display text-2xl italic leading-snug md:text-4xl">
                  Origin story: music, mistakes, and one too many side quests.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
                  Born and raised in Chennai, which is less a location and more
                  a personality trait I can't opt out of. School was a phase I
                  survived mostly by treating report cards as narrative
                  suggestions. The real breakthrough happened when I started
                  taking things apart — software, tracks, my own patience —
                  just to see what made noise. Turns out that exact impulse is
                  the job description for most backend engineering.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
                  College clicked in a way school never did — mostly because
                  they stopped asking me to memorise the periodic table and
                  started letting me build things. I'm that B.Tech IT student
                  who treats lectures as background noise and side projects as
                  the main event. I learn exactly what the current disaster
                  demands, ship before I'm ready, and then pretend the chaos was
                  intentional. Everything else is scaffolding I keep promising
                  to document.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============= HOBBIES — FLIP CARDS ============= */}
      <section className="relative overflow-hidden border-b border-border">
        <Watermark
          text="OFF-CLOCK"
          className="left-[-2vw] top-8 text-[16vw] rotate-[-3deg]"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-20">
          <div className="mb-12 grid grid-cols-12 gap-4">
            <p className="col-span-12 md:col-span-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              (02) — off-clock
            </p>
            <div className="col-span-12 md:col-span-9">
              <h2 className="font-display text-4xl leading-[0.95] md:text-5xl">
                Not coding? <span className="italic text-accent">Probably this.</span>
              </h2>
              <p className="mt-4 max-w-lg text-sm text-muted-foreground md:text-base">
                Hover a card. Each one has a front (safe for LinkedIn) and a
                back (definitely not).
              </p>
            </div>
          </div>
          <HobbyFlip items={hobbies} />
        </div>
      </section>

      {/* ============= CHRONOLOGY (sticky year rail) ============= */}
      <section className="relative overflow-hidden border-b border-border bg-surface">
        <Watermark
          text="TIME"
          className="right-[-2vw] top-8 text-[22vw] rotate-[4deg]"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-20">
          <div className="mb-14 grid grid-cols-12 gap-4">
            <p className="col-span-12 md:col-span-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              (03) — the paper trail
            </p>
            <h2 className="col-span-12 md:col-span-9 font-display text-4xl leading-[0.95] md:text-5xl">
              A short <span className="italic text-accent">chronology</span>.
            </h2>
          </div>

          <Timeline
            data={[
              {
                title: "Feb 2026",
                content: (
                  <div>
                    <h3 className="font-display text-2xl leading-tight text-foreground md:text-4xl">Backend Intern · CodeAlpha</h3>
                    <div className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
                      Remote, one-month backend sprint (Feb 2026). API design,
                      data modelling, and the kind of server architecture that
                      doesn't wake anyone up at 3 AM. Ref:{" "}
                      <span className="text-foreground">CA/DF1/186733</span>.
                    </div>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <a href="/codealpha-offer-letter.pdf" target="_self" className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs uppercase tracking-[0.2em] text-foreground transition-colors hover:border-accent hover:text-accent">
                        Offer letter <span className="text-[10px]">↗</span>
                      </a>
                    </div>
                  </div>
                ),
              },
              {
                title: "Jan 2026",
                content: (
                  <div>
                    <h3 className="font-display text-2xl leading-tight text-foreground md:text-4xl">Java Full-Stack Intern · Apollo</h3>
                    <div className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
                      An intensive January 2026 at Apollo Computer Education
                      (Navalur, Chennai). Spring Boot, JPA, and the sacred art
                      of turning a whiteboard sketch into a working service in
                      a month.
                    </div>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <a href="/apollo-certificate.jpeg" target="_self" className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs uppercase tracking-[0.2em] text-foreground transition-colors hover:border-accent hover:text-accent">
                        Certificate <span className="text-[10px]">↗</span>
                      </a>
                      <a href="/apollo-completion-letter.jpeg" target="_self" className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs uppercase tracking-[0.2em] text-foreground transition-colors hover:border-accent hover:text-accent">
                        Completion Letter <span className="text-[10px]">↗</span>
                      </a>
                      <a href="/apollo-offer-letter.jpeg" target="_self" className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs uppercase tracking-[0.2em] text-foreground transition-colors hover:border-accent hover:text-accent">
                        Offer Letter <span className="text-[10px]">↗</span>
                      </a>
                    </div>
                  </div>
                ),
              },
              {
                title: "2024 — 2028",
                content: (
                  <div>
                    <h3 className="font-display text-2xl leading-tight text-foreground md:text-4xl">B.Tech Information Technology</h3>
                    <div className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
                      Mohamed Sathak A. J. College of Engineering, Siruseri IT Park. 
                      The curriculum is giving me a rock-solid foundation in Java and core software engineering principles. 
                      Meanwhile, I treat my free time as a lab for side-quests — diving deep into full-stack development, 
                      building RAG (Retrieval-Augmented Generation) systems, and experimenting with modern AI tools 
                      to push past traditional coursework.
                    </div>
                  </div>
                ),
              },
              {
                title: "2021 — 2024",
                content: (
                  <div>
                    <h3 className="font-display text-2xl leading-tight text-foreground md:text-4xl">Computer Science · Gurunanak Mat. Hr. Sec. School</h3>
                    <div className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
                      Class 10 (2021–22) ·{" "}
                      <span className="text-foreground">62.20%</span>. Class 12
                      (2023–24) ·{" "}
                      <span className="text-foreground">66.17%</span>. 
                      Specialized in the Computer Science stream (CSE department). 
                      School was the classic training montage — it didn't just teach me the basics of programming, 
                      but the stubborn persistence required to fix a bug when you have absolutely no idea what's wrong.
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </div>
      </section>

      {/* ============= SKILL ORBITS ============= */}
      <section className="relative overflow-hidden border-b border-border">
        <Watermark
          text="STACK"
          variant="shade"
          className="left-[-1vw] top-8 text-[18vw] rotate-[-3deg]"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-20">
          <div className="mb-12 grid grid-cols-12 gap-4">
            <p className="col-span-12 md:col-span-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              (04) — the toolkit
            </p>
            <div className="col-span-12 md:col-span-9">
              <h2 className="font-display text-4xl leading-[0.95] md:text-5xl">
                Things I <span className="italic text-accent">reach for</span>.
              </h2>
              <p className="mt-4 max-w-lg text-sm text-muted-foreground md:text-base">
                Poke a chip. It'll poke back — reluctantly, like a cat.
              </p>
            </div>
          </div>
          <SkillOrbits skills={stack} />
        </div>
      </section>

      {/* ============= LANGUAGES ============= */}
      <section className="relative overflow-hidden border-b border-border bg-surface">
        <Watermark
          text="TONGUES"
          variant="wet"
          className="right-[-2vw] bottom-4 text-[16vw] rotate-[3deg]"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-20">
          <div className="mb-12 grid grid-cols-12 gap-4">
            <p className="col-span-12 md:col-span-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              (05) — languages
            </p>
            <h2 className="col-span-12 md:col-span-9 font-display text-4xl leading-[0.95] md:text-5xl">
              Three <span className="italic text-accent">tongues</span>, wildly uneven.
            </h2>
          </div>
          <div className="mx-auto max-w-3xl">
            <LanguageBars langs={langs} />
          </div>
        </div>
      </section>

      {/* ============= CTA ============= */}
      <section className="relative overflow-hidden">
        <Watermark
          text="TALK"
          className="left-[-1vw] top-4 text-[20vw] rotate-[-3deg]"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-24 text-center md:px-10 md:py-20">
          <Reveal direction="up">
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
              end of tour · coffee's still hot
            </p>
            <h3 className="mt-6 font-display text-5xl leading-[0.95] md:text-4xl">
              Alright, your <span className="italic text-accent">turn</span>.
            </h3>
            <p className="mx-auto mt-6 max-w-md text-sm text-muted-foreground md:text-base">
              You made it to the bottom. I'm impressed. Or concerned. Both
              are equally valid reactions.
            </p>
            <div className="mt-10 inline-block">
              <Magnetic strength={0.35}>
                <Link to="/contact" className="btn-neo">
                  Start a conversation <ArrowUpRight size={16} />
                </Link>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
