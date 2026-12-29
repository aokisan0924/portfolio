"use client";

import { motion } from "framer-motion";

const links = [
  { label: "Habi Weave", value: "habiweave.com", href: "https://habiweave.com" },
  {
    label: "Email",
    value: "jeffraesapla24@gmail.com",
    href: "mailto:jeffraesapla24@gmail.com",
  },
  {
    label: "GitHub",
    value: "github.com/aokisan0924",
    href: "https://github.com/aokisan0924",
  },
  {
    label: "LinkedIn",
    value: "in/jeffrae-ave-sapla",
    href: "https://www.linkedin.com/in/jeffrae-ave-sapla/",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-8 sm:py-28">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2rem] bg-text px-6 py-10 text-bg sm:px-10 sm:py-14"
        >
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/25 blur-3xl" />
          <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="text-sm font-medium text-bg/65">Get in touch</p>
              <h2 className="mt-3 max-w-2xl font-display text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
                Need a developer who understands both code and operations?
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-bg/70 sm:text-base">
                I&apos;m open to full-time software development, IT systems support,
                business and data analysis, and operations roles, as well as selected client projects.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="mailto:jeffraesapla24@gmail.com"
                  className="focus-ring inline-flex items-center justify-center rounded-full bg-bg px-5 py-3 text-sm font-semibold text-text transition hover:-translate-y-0.5"
                >
                  Send an email
                </a>

                <a
                  href="/resume.pdf"
                  download
                  className="focus-ring inline-flex items-center justify-center rounded-full border border-bg/25 px-5 py-3 text-sm font-semibold text-bg transition hover:bg-bg/10"
                >
                  Download résumé
                </a>
              </div>
            </div>

            <div className="grid gap-3">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="rounded-2xl border border-bg/15 bg-bg/5 p-4 transition hover:bg-bg/10"
                >
                  <p className="text-xs text-bg/50">{link.label}</p>
                  <p className="mt-1 break-all text-sm font-medium text-bg">
                    {link.value}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <footer className="mt-8 flex flex-col gap-2 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Jeffrae A. Sapla</span>
          <span>Built with Next.js, Tailwind CSS, and Framer Motion.</span>
        </footer>
      </div>
    </section>
  );
}
