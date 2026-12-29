"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const stats = [
  ["3+", "Years of IT experience"],
  ["Live", "Australian client projects"],
  ["Full-stack", "Business systems"],
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0 soft-grid opacity-40" />
      <div className="absolute inset-0 bg-hero-light" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:py-32">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1.5 text-xs font-medium text-muted backdrop-blur"
          >
            <span className="h-2 w-2 rounded-full bg-success" />
            Open to full-time IT and development roles
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.04 }}
            className="max-w-4xl font-display text-5xl font-bold leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:text-7xl"
          >
            I build reliable
            <span className="gradient-text"> digital systems </span>
            for real operations.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg"
          >
            Full-stack developer and IT specialist building and supporting
            production platforms for education, payroll, cooperative finance,
            inventory, and business operations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#projects"
              className="focus-ring inline-flex items-center justify-center rounded-full bg-text px-5 py-3 text-sm font-semibold text-bg transition hover:-translate-y-0.5"
            >
              View selected work
            </a>

            <a
              href="https://github.com/aokisan0924"
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center justify-center rounded-full border border-border bg-surface/75 px-5 py-3 text-sm font-semibold text-text backdrop-blur transition hover:-translate-y-0.5 hover:border-primary/40"
            >
              GitHub ↗
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.26, duration: 0.6 }}
            className="mt-10 grid max-w-2xl grid-cols-3 gap-3"
          >
            {stats.map(([value, label]) => (
              <div
                key={label}
                className="rounded-2xl border border-border bg-surface/60 p-4 backdrop-blur"
              >
                <div className="font-display text-xl font-semibold sm:text-2xl">
                  {value}
                </div>
                <div className="mt-1 text-xs leading-5 text-muted">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="mx-auto w-full max-w-md"
        >
          <div className="card relative overflow-hidden rounded-[2rem] p-3">
            <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-primary/10 to-transparent" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem] bg-surface2">
              <Image
                src="/profile.jpeg"
                alt="Jeffrae A. Sapla"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent p-5 pt-20 text-white">
                <p className="text-sm font-medium">Jeffrae A. Sapla</p>
                <p className="mt-1 text-xs text-white/75">
                  Full-stack Developer · Philippines
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
