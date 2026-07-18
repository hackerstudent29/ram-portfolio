import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";

/**
 * "Preview peek" hint at the bottom of a section — teases the next
 * section's title so users feel pulled to keep scrolling.
 */
export function SectionPeek({
  nextLabel,
  className = "",
}: {
  nextLabel: string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      aria-hidden
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`pointer-events-none flex items-center justify-center gap-3 pb-6 pt-10 ${className}`}
    >
      <span className="h-px w-8 bg-accent/40" />
      <span className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
        Next — <span className="text-accent">{nextLabel}</span>
      </span>
      <motion.span
        animate={reduced ? undefined : { y: [0, 4, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="text-accent"
      >
        <ArrowDown size={12} />
      </motion.span>
    </motion.div>
  );
}
