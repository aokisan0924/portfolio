"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import StatusRing from "./StatusRing";

const metrics = [
  { label: "Systems shipped", value: "04" },
  { label: "In production", value: "03" },
  { label: "Uptime focus", value: "24/7" },
  { label: "Stack", value: "LARAVEL + REACT" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden grid-bg border-b border-edge"
    >
      {/* ambient glow */}
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-40 left-1/3 h-96 w-96 rounded-full bg-cyan/20 blur-[120px]"
      />

      <div className="relative max-w-6xl mx-auto px-6 sm:px-10 pt-20 pb-24 sm:pt-28 sm:pb-32 grid lg:grid-cols-[1fr_auto] gap-14 items-center">
        <div>
          <StatusRing className="mb-7" />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-cyan mb-4"
          >
            Cauayan City, Isabela, PH
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display font-bold leading-[0.95] text-[13vw] sm:text-6xl lg:text-7xl xl:text-[5rem] tracking-tight"
          >
            Jeffrae A.{" "}
            <span className="bg-gradient-to-r from-cyan to-violet bg-clip-text text-transparent">
              Sapla
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-8 max-w-xl text-lg sm:text-xl text-muted leading-relaxed"
          >
            Full-stack web developer engineering the core systems
            cooperatives run on — loan ledgers, payroll, POS, member
            portals. Laravel backend, React frontend, built for accuracy
            at scale.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <a
              href="#entries"
              className="font-mono text-xs uppercase tracking-[0.15em] bg-cyan text-bg px-5 py-3 rounded-full hover:shadow-glow transition-shadow focus-ring"
            >
              View systems →
            </a>

            <a
              href="https://github.com/aokisan0924"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs uppercase tracking-[0.15em] border border-edge text-text px-5 py-3 rounded-full hover:border-cyan/60 hover:text-cyan transition-colors focus-ring"
            >
              GitHub ↗
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-xl border-t border-edge pt-6 font-mono text-xs uppercase tracking-wide"
          >
            {metrics.map((m) => (
              <div key={m.label}>
                <dt className="text-muted">{m.label}</dt>
                <dd className="mt-1 text-cyan">{m.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Photo — HUD-framed ID panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 110, damping: 16, delay: 0.3 }}
          className="justify-self-center lg:justify-self-end"
        >
          <div className="hud-frame relative w-56 sm:w-64 rounded-2xl border border-edge bg-panel/60 backdrop-blur-sm p-4 shadow-glow">
            <span className="hud-corner-tr" />
            <span className="hud-corner-bl" />

            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-panel2 border border-edge">
              {/* Drop your headshot at /public/profile.jpg — this fills automatically */}
              <Image
                src="/profile.jpeg"
                alt="Jeffrae A. Sapla"
                fill
                sizes="256px"
                className="object-cover"
                priority
              />
            </div>

            <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              <span>ID · JAS-01</span>
              <span className="flex items-center gap-1.5 text-mint">
                <span className="status-dot h-1.5 w-1.5 rounded-full bg-mint" />
                verified
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}