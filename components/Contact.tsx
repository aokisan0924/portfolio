"use client";

import { motion } from "framer-motion";

const links = [
  { label: "Email", value: "jeffraesapla24@gmail.com", href: "mailto:jeffraesapla24@gmail.com" },
  { label: "GitHub", value: "github.com/aokisan0924", href: "https://github.com/aokisan0924" },
  { label: "LinkedIn", value: "in/jeffrae-ave-sapla", href: "https://www.linkedin.com/in/jeffrae-ave-sapla/" },
];

export default function Contact() {
  return (
    <section id="contact" className="relative border-t border-edge grid-bg overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-60" />
      <div className="relative max-w-6xl mx-auto px-6 sm:px-10 py-24">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-cyan mb-4"
        >
          Contact
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="font-display text-4xl sm:text-6xl font-bold max-w-2xl leading-[1.05] text-text"
        >
          Let's build something{" "}
          <span className="bg-gradient-to-r from-cyan to-violet bg-clip-text text-transparent">
            production-ready
          </span>
          .
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-6 max-w-xl text-lg text-muted"
        >
          Open to full-stack roles and freelance builds — especially systems
          where accuracy and accountability matter.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <a
            href="mailto:jeffraesapla24@gmail.com"
            className="font-mono text-xs uppercase tracking-[0.15em] bg-cyan text-bg px-5 py-3 rounded-full hover:shadow-glow transition-shadow focus-ring"
          >
            Email me →
          </a>
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] border border-edge text-text px-5 py-3 rounded-full hover:border-cyan/60 hover:text-cyan transition-colors focus-ring"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download résumé
          </a>
        </motion.div>

        <div className="mt-12 grid sm:grid-cols-3 gap-5">
          {links.map((l, i) => (
            <motion.a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.06 }}
              className="hud-frame group relative rounded-xl border border-edge bg-panel/50 backdrop-blur-sm p-5 hover:border-cyan/50 hover:shadow-glow transition-all focus-ring"
            >
              <span className="hud-corner-tr" />
              <span className="hud-corner-bl" />
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted mb-1">
                {l.label}
              </p>
              <p className="text-text group-hover:text-cyan transition-colors break-all">
                {l.value}
              </p>
            </motion.a>
          ))}
        </div>
      </div>

      <footer className="relative max-w-6xl mx-auto px-6 sm:px-10 pb-10 flex flex-wrap gap-3 justify-between font-mono text-[11px] uppercase tracking-wide text-muted border-t border-edge pt-6">
        <span>© {new Date().getFullYear()} Jeffrae A. Sapla</span>
        <span className="flex items-center gap-1.5 text-mint">
          <span className="status-dot h-1.5 w-1.5 rounded-full bg-mint" />
          all systems operational
        </span>
      </footer>
    </section>
  );
}