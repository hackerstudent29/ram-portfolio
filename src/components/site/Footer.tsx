import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Github, Linkedin, Instagram, Mail, ArrowUpRight, MapPin } from "lucide-react";

const socials = [
  { label: "GitHub", href: "https://github.com/hackerstudent29", icon: Github, external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ramanathan-s-it", icon: Linkedin, external: true },
  { label: "Instagram", href: "https://www.instagram.com/ramzendrum?igsh=MTNsM2pmOXlkeHFvdA==", icon: Instagram, external: true },
  { label: "Email", href: "mailto:ramanathanb86@gmail.com", icon: Mail, external: false },
] as const;

const nav = [
  { label: "Home", to: "/" },
  { label: "Work", to: "/work" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

const EASE = [0.16, 1, 0.3, 1] as const;

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-background">
      <div className="mx-auto max-w-5xl px-6 py-14 md:px-10 md:py-20">
        {/* Big goodbye */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="grid gap-6 border-b border-border pb-10 md:grid-cols-[1fr_auto] md:items-end"
        >
          <div>
            <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
              <motion.span
                className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
                animate={{ scale: [1, 1.6, 1], opacity: [1, 0.4, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              Still here?
            </p>
            <p className="mt-4 max-w-lg font-display text-3xl leading-tight text-foreground md:text-4xl">
              Alright, you win — <span className="italic text-accent">now what?</span>
            </p>
          </div>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link to="/contact" className="btn-neo w-fit">
              Make it official <ArrowUpRight size={14} />
            </Link>
          </motion.div>
        </motion.div>

        {/* Middle row */}
        <div className="mt-10 grid gap-8 md:grid-cols-[1.2fr_1fr_1fr] md:items-start">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="space-y-3"
          >
            <Link to="/" className="inline-flex items-baseline gap-1 font-display text-2xl tracking-tight text-foreground">
              ram<span className="italic text-accent">portfolio</span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Java backend, chaotic-good frontend, and a sound engineer's
              taste for clean signal paths.
            </p>
          </motion.div>

          {/* Nav */}
          <motion.nav
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05, ease: EASE }}
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Navigate</p>
            <ul className="mt-3 grid grid-cols-2 gap-y-2 text-sm md:grid-cols-1">
              {nav.map((n, i) => (
                <motion.li
                  key={n.label}
                  initial={{ opacity: 0, x: -6 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
                >
                  <Link
                    to={n.to}
                    className="accent-underline text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {n.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.nav>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Find me</p>
            <ul className="mt-3 flex flex-wrap gap-2.5">
              {socials.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.li
                    key={s.label}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + i * 0.06, duration: 0.4, ease: EASE }}
                    whileHover={{ y: -3, rotate: -3 }}
                  >
                    <a
                      href={s.href}
                      aria-label={s.label}
                      target={s.external ? "_blank" : undefined}
                      rel={s.external ? "noopener noreferrer" : undefined}
                      className="icon-tile"
                    >
                      <Icon size={16} strokeWidth={1.75} aria-hidden />
                    </a>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© 2026 Ramanathan S. — Built in Chennai, fuelled by filter coffee.</p>
          <motion.p
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em]"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <MapPin size={11} className="text-accent" /> Based in Chennai · shipping things · loading…
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
