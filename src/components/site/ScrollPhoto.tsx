import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useInView } from "framer-motion";

type Props = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  children?: React.ReactNode;
  /**
   * When true, the reveal waits until the user has scrolled at least a bit
   * before firing — so on initial page load the image stays in its hidden
   * state instead of animating in without a scroll gesture.
   */
  waitForScroll?: boolean;
};

/**
 * Cinematic on-enter photo reveal. Vertical mask-slide + gentle scale settle.
 * Uses transform / clip-path / opacity only. Falls back to fade under
 * reduced-motion.
 */
export function ScrollPhoto({
  src,
  alt,
  className,
  imgClassName,
  children,
  waitForScroll = false,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });

  // Gate the reveal on an actual user scroll gesture when requested.
  const [hasScrolled, setHasScrolled] = useState(!waitForScroll);
  useEffect(() => {
    if (!waitForScroll) return;
    if (typeof window === "undefined") return;
    if (window.scrollY > 4) {
      setHasScrolled(true);
      return;
    }
    const onScroll = () => {
      if (window.scrollY > 4) {
        setHasScrolled(true);
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [waitForScroll]);

  const shouldReveal = inView && hasScrolled;
  const EASE = [0.22, 1, 0.36, 1] as const;
  const hiddenMask = { clipPath: "inset(100% 0% 0% 0% round 20px)" };
  const visibleMask = { clipPath: "inset(0% 0% 0% 0% round 20px)" };

  if (reduced) {
    return (
      <div
        ref={ref}
        className={`relative overflow-hidden rounded-2xl border border-border bg-surface ${className ?? ""}`}
      >
        <img
          src={src}
          alt={alt}
          loading="eager"
          className={`aspect-[4/5] w-full object-cover ${imgClassName ?? ""}`}
        />
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial={hiddenMask}
      animate={shouldReveal ? visibleMask : hiddenMask}
      transition={{ duration: 1.3, ease: EASE }}
      className={`relative overflow-hidden rounded-2xl border border-border bg-surface ${className ?? ""}`}
      style={{ willChange: "clip-path" }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="eager"
        initial={{ scale: 1.25 }}
        animate={shouldReveal ? { scale: 1 } : { scale: 1.25 }}
        transition={{ duration: 1.8, ease: EASE }}
        className={`aspect-[4/5] w-full object-cover ${imgClassName ?? ""}`}
      />
      {children}
    </motion.div>
  );
}
