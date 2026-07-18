import { motion } from "framer-motion";

/** Waving Indian tricolour built with inline SVG + CSS wave animation. */
export function IndianFlag({ size = 28 }: { size?: number }) {
  return (
    <motion.span
      className="relative inline-flex items-center gap-2 align-middle"
      initial={{ opacity: 0, x: -8 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Based in India"
      title="Based in India"
    >
      <span
        className="inline-block overflow-hidden rounded-[2px] shadow-sm ring-1 ring-black/10"
        style={{ width: size * 1.5, height: size }}
      >
        <svg
          viewBox="0 0 90 60"
          width={size * 1.5}
          height={size}
          preserveAspectRatio="none"
          className="flag-wave block"
        >
          <defs>
            <filter id="flagWave" x="0" y="0" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.02 0.06" numOctaves="2" seed="4">
                <animate attributeName="baseFrequency" dur="6s" values="0.02 0.06;0.04 0.08;0.02 0.06" repeatCount="indefinite" />
              </feTurbulence>
              <feDisplacementMap in="SourceGraphic" scale="6" />
            </filter>
          </defs>
          <g filter="url(#flagWave)">
            <rect width="90" height="20" fill="#FF9933" />
            <rect y="20" width="90" height="20" fill="#FFFFFF" />
            <rect y="40" width="90" height="20" fill="#138808" />
            <circle cx="45" cy="30" r="6" fill="none" stroke="#000080" strokeWidth="1" />
            <g stroke="#000080" strokeWidth="0.5">
              {Array.from({ length: 24 }).map((_, i) => {
                const a = (i * Math.PI) / 12;
                return (
                  <line
                    key={i}
                    x1={45}
                    y1={30}
                    x2={45 + Math.cos(a) * 6}
                    y2={30 + Math.sin(a) * 6}
                  />
                );
              })}
            </g>
          </g>
        </svg>
      </span>
    </motion.span>
  );
}
