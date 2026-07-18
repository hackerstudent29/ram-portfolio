import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { projects, getProject, type Project } from "../lib/projects";
import { Reveal } from "../components/site/Reveal";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }): { project: Project } => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.project;
    if (!p) return { meta: [{ title: "Project — Ramanathan S." }] };
    return {
      meta: [
        { title: `${p.title} — Ramanathan S.` },
        { name: "description", content: p.description },
        { property: "og:title", content: `${p.title} — Ramanathan S.` },
        { property: "og:description", content: p.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/work/${p.slug}` },
      ],
      links: [{ rel: "canonical", href: `/work/${p.slug}` }],
    };
  },
  notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="text-center">
        <p className="font-display text-6xl text-accent">Not found.</p>
        <Link
          to="/work"
          className="mt-6 inline-block accent-underline text-sm uppercase tracking-[0.2em]"
        >
          Back to work →
        </Link>
      </div>
    </div>
  ),
  component: ProjectDetail,
});

function ProjectDetail() {
  const data = Route.useLoaderData() as { project: Project };
  const p = data.project;
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto max-w-5xl px-6 pt-40 pb-16 md:px-10 md:pt-32 md:pb-16">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground accent-underline"
          >
            <ArrowLeft size={14} />
            All work
          </Link>

          <div className="mt-8 flex items-baseline gap-6">
            <span className="font-display text-xl text-accent md:text-2xl">
              {p.number}
            </span>
            <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              {p.timeline}
            </span>
          </div>

          <h1 className="mt-4 font-display text-[clamp(2.5rem,8vw,7rem)] leading-[0.95] tracking-tight text-balance">
            {p.title}
          </h1>
          <p className="mt-6 max-w-2xl font-display text-xl italic text-accent md:text-2xl">
            {p.tagline}
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {p.badges.map((b) => (
              <span
                key={b}
                className="rounded-full border border-accent/40 bg-accent/5 px-3 py-1 text-xs text-accent"
              >
                {b}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={p.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-neo"
            >
              Live Demo <ExternalLink size={14} />
            </a>
            <a
              href={p.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <Github size={14} /> Source on GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-5xl gap-12 px-6 py-24 md:grid-cols-12 md:px-10 md:py-20">
          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Overview
            </p>
          </div>
          <div className="md:col-span-8">
            <Reveal>
              <p className="font-display text-2xl leading-[1.3] text-balance md:text-3xl">
                {p.description}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Metrics */}
      {p.metrics && p.metrics.length > 0 && (
        <section className="border-b border-border">
          <div className="mx-auto max-w-5xl px-6 py-20 md:px-10 md:py-16">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              At a glance
            </p>
            <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
              {p.metrics.map((m, i) => (
                <Reveal key={m.label} delay={i * 0.08} direction="up">
                  <p className="font-display text-4xl leading-none text-accent md:text-4xl">
                    {m.value}
                  </p>
                  <p className="mt-3 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                    {m.label}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Story */}
      {p.story && p.story.length > 0 && (
        <section className="border-b border-border">
          <div className="mx-auto max-w-5xl px-6 py-24 md:px-10 md:py-20">
            <div className="grid gap-12 md:grid-cols-12">
              <div className="md:col-span-4">
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  The story
                </p>
                <h3 className="mt-4 font-display text-3xl leading-tight md:text-4xl">
                  From <span className="italic text-accent">observation</span> to production.
                </h3>
              </div>
              <div className="md:col-span-8">
                <div className="space-y-14">
                  {p.story.map((s, i) => (
                    <Reveal
                      key={s.heading}
                      delay={i * 0.05}
                      direction={i % 2 === 0 ? "left" : "right"}
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-display text-sm text-accent">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h4 className="font-display text-2xl leading-tight md:text-3xl">
                          {s.heading}
                        </h4>
                      </div>
                      <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground/85 md:text-lg">
                        {s.body}
                      </p>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Quote */}
      {p.quote && (
        <section className="border-b border-border bg-surface">
          <div className="mx-auto max-w-4xl px-6 py-24 text-center md:px-10 md:py-20">
            <Reveal direction="scale">
              <p className="font-display text-2xl italic leading-relaxed text-foreground md:text-4xl">
                &ldquo;{p.quote.text}&rdquo;
              </p>
              {p.quote.attribution && (
                <p className="mt-6 text-sm text-muted-foreground">
                  — {p.quote.attribution}
                </p>
              )}
            </Reveal>
          </div>
        </section>
      )}


      {/* Meta grid */}
      {(p.role || p.challenges) && (
        <section className="border-b border-border bg-surface">
          <div className="mx-auto grid max-w-5xl gap-12 px-6 py-20 md:grid-cols-12 md:px-10 md:py-20">
            {p.role && (
              <div className="md:col-span-4">
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Role
                </p>
                <p className="mt-4 text-base text-foreground/85">{p.role}</p>
              </div>
            )}
            {p.timeline && (
              <div className="md:col-span-3">
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Timeline
                </p>
                <p className="mt-4 font-display text-3xl">{p.timeline}</p>
              </div>
            )}
            {p.challenges && (
              <div className="md:col-span-5">
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Challenges & learnings
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {p.challenges}
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Features */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-5xl gap-12 px-6 py-24 md:grid-cols-12 md:px-10 md:py-20">
          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Key features
            </p>
            <h3 className="mt-4 font-display text-3xl md:text-4xl">
              What it does.
            </h3>
          </div>
          <ul className="md:col-span-8">
            {p.features.map((f, i) => (
              <Reveal
                as="li"
                key={f}
                delay={i * 0.05}
                className="flex gap-6 border-t border-border py-6"
              >
                <span className="font-display text-sm text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-base leading-relaxed text-foreground/90">
                  {f}
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Stack */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-5xl gap-12 px-6 py-24 md:grid-cols-12 md:px-10 md:py-20">
          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Stack
            </p>
            <h3 className="mt-4 font-display text-3xl md:text-4xl">
              How it's built.
            </h3>
          </div>
          <div className="flex flex-wrap gap-2 md:col-span-8">
            {p.stack.map((s) => (
              <span
                key={s}
                className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm text-foreground/85"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Next project */}
      <section>
        <div className="mx-auto max-w-5xl px-6 py-24 md:px-10 md:py-20">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Next project
          </p>
          <Link
            to="/work/$slug"
            params={{ slug: next.slug }}
            className="group mt-6 flex items-baseline justify-between gap-6"
          >
            <span className="font-display text-4xl leading-tight transition-colors group-hover:text-accent md:text-5xl">
              {next.title}
            </span>
            <ArrowUpRight
              className="text-muted-foreground transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
              size={32}
            />
          </Link>
        </div>
      </section>
    </>
  );
}
