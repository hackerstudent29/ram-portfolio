import { useEffect, useState } from "react";

type Item = { id: string; label: string };

/**
 * Fixed side-rail progress dots.
 * Uses IntersectionObserver to track which section is currently in view
 * and lets the user jump between sections.
 */
export function SectionProgressDots({ items }: { items: Item[] }) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const els = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => !!el);
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="Section navigation"
      className="pointer-events-none fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 md:block"
    >
      <ul className="pointer-events-auto flex flex-col items-end gap-4">
        {items.map((it) => {
          const isActive = active === it.id;
          return (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                aria-label={it.label}
                className="group flex items-center gap-3"
              >
                <span
                  className={`whitespace-nowrap text-[10px] uppercase tracking-[0.3em] transition-all duration-500 ${
                    isActive
                      ? "text-accent opacity-100"
                      : "opacity-0 group-hover:opacity-70 text-muted-foreground"
                  }`}
                >
                  {it.label}
                </span>
                <span
                  className={`block h-px transition-all duration-500 ${
                    isActive ? "w-8 bg-accent" : "w-4 bg-border group-hover:w-6"
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
