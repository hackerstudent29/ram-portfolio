import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

/**
 * Reveals each word/segment by tying its opacity + blur to scroll progress.
 * Encourages users to slow down and read as they scroll past.
 *
 * Children may be plain text or an array of ReactNodes (to allow inline
 * accents/spans that themselves highlight without being split).
 */
export function WordScrollReveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 40%"],
  });

  const nodes = Array.isArray(children) ? children : [children];
  // Flatten into tokens: strings get split by whitespace, ReactNodes stay atomic.
  const tokens: ReactNode[] = [];
  nodes.forEach((n) => {
    if (typeof n === "string") {
      n.split(/(\s+)/).forEach((piece) => {
        if (piece.length) tokens.push(piece);
      });
    } else {
      tokens.push(n);
    }
  });

  const wordTokens = tokens.filter(
    (t) => !(typeof t === "string" && /^\s+$/.test(t)),
  );
  const total = Math.max(wordTokens.length, 1);

  if (reduced) {
    return (
      <p ref={ref} className={className}>
        {children}
      </p>
    );
  }

  let wordIndex = -1;
  return (
    <p ref={ref} className={className}>
      {tokens.map((t, i) => {
        if (typeof t === "string" && /^\s+$/.test(t)) {
          return <span key={i}>{t}</span>;
        }
        wordIndex++;
        const start = wordIndex / total;
        const end = Math.min(1, start + 1.4 / total);
        return (
          <RevealToken key={i} scroll={scrollYProgress} start={start} end={end}>
            {t}
          </RevealToken>
        );
      })}
    </p>
  );
}

function RevealToken({
  children,
  scroll,
  start,
  end,
}: {
  children: ReactNode;
  scroll: ReturnType<typeof useScroll>["scrollYProgress"];
  start: number;
  end: number;
}) {
  const opacity = useTransform(scroll, [start, end], [0.15, 1]);
  const y = useTransform(scroll, [start, end], [8, 0]);
  return (
    <motion.span style={{ opacity, y, display: "inline-block", willChange: "transform, opacity" }}>
      {children}
    </motion.span>
  );
}
