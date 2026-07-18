import { useRef, type ReactNode, type MouseEvent } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Wraps any child element and translates it toward the cursor.
 * Works with TanStack <Link>, buttons, or plain elements.
 */
export function Magnetic({
  children,
  strength = 0.25,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const bounds = useRef<DOMRect | null>(null);
  const reduced = useReducedMotion();

  const onEnter = () => {
    if (ref.current) {
      bounds.current = ref.current.getBoundingClientRect();
    }
  };

  const onMove = (e: MouseEvent) => {
    if (reduced || !ref.current || !bounds.current) return;
    // Disable magnetic effect on touch devices (where hover is not supported natively)
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) return;
    
    const r = bounds.current;
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    ref.current.style.transform = `translate(${x}px, ${y}px)`;
  };
  
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0px, 0px)";
    bounds.current = null;
  };

  return (
    <span
      ref={ref}
      onMouseEnter={onEnter}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`inline-block will-change-transform ${className ?? ""}`}
      style={{ transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)" }}
    >
      {children}
    </span>
  );
}
