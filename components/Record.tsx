"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./Projects";

const roles = [
  {
    period: "Oct 2023 — Present",
    title: "IT Specialist",
    org: "People's Multi-Purpose Cooperative",
    bullets: [
      "Built and maintain the cooperative's official website",
      "Developed internal systems with Laravel, Tailwind CSS, and React",
      "IT support across satellite and main office locations",
    ],
  },
  {
    period: "Oct 2024 — Present",
    title: "Administrative Officer",
    org: "People's Multi-Purpose Cooperative",
    bullets: [
      "Draft cooperative policies, memorandums, and meeting minutes",
      "Monitor monthly share capital contributions and membership records",
    ],
  },
  {
    period: "Oct 2024 — Present",
    title: "Board Secretary",
    org: "People's Multi-Purpose Cooperative",
    bullets: [
      "Transcribe minutes of monthly Board meetings",
      "Draft official Board Resolutions and Secretary Certificates",
    ],
  },
];

export default function Record() {
  return (
    <section id="record" className="relative bg-panel/30 border-y border-edge">
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-6 sm:px-10 py-24">
        <SectionHeading eyebrow="Record" title="Runtime log" />

        <div className="mt-12 grid lg:grid-cols-[1fr_1.3fr] gap-10">
          {/* Profile panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="hud-frame relative rounded-2xl border border-edge bg-panel/60 backdrop-blur-sm p-8 h-fit"
          >
            <span className="hud-corner-tr" />
            <span className="hud-corner-bl" />
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan mb-4">
              Profile
            </p>
            <h3 className="font-display text-2xl font-semibold mb-6 text-text">
              Jeffrae A. Sapla
            </h3>
            <dl className="space-y-4 font-mono text-sm">
              <Row label="Education" value="BS Computer Science, Business Analytics — Isabela State University" />
              <Row label="Location" value="Cauayan City, Isabela, PH" />
              <Row label="Certification" value="NC II — Computer System Servicing" />
              <Row label="Languages" value="Tagalog, Ilocano, English" />
            </dl>
            <p className="mt-6 text-muted leading-relaxed text-sm">
              I apply IT and administrative-management experience to support
              efficient operations and build software that holds up under
              real financial and organizational scrutiny.
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="space-y-0">
            {roles.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="border-b border-edge py-7 grid sm:grid-cols-[10rem_1fr] gap-3"
              >
                <p className="font-mono text-xs uppercase tracking-wide text-cyan">
                  {r.period}
                </p>
                <div>
                  <h4 className="font-display text-xl sm:text-2xl font-semibold text-text">
                    {r.title}{" "}
                    <span className="text-muted font-body text-base sm:text-lg font-normal">
                      — {r.org}
                    </span>
                  </h4>
                  <ul className="mt-3 space-y-1.5 text-muted text-sm leading-relaxed">
                    {r.bullets.map((b) => (
                      <li key={b} className="flex gap-2">
                        <span className="text-mint">▸</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-edge pb-2">
      <dt className="text-muted uppercase text-xs tracking-wide shrink-0">
        {label}
      </dt>
      <dd className="text-text/90 text-right text-xs sm:text-sm">{value}</dd>
    </div>
  );
}