"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "./Projects";

const roles = [
  {
    period: "2026 — Present",
    title: "Independent Software Developer",
    org: "Habi Weave · Client projects",
    bullets: [
      "Developed and delivered the BLIR HRMS for an Australian remote-staffing company.",
      "Delivered the Red Edge Property Institute (REPI) website and Student Management System; both are live. Developing its Learning Management System.",
      "Built Habi Weave and am developing Habi Payroll, including company and employee records, attendance, leave and loans.",
    ],
  },
  {
    period: "Oct 2023 — Sep 2026",
    title: "IT Specialist",
    org: "People's Multi-Purpose Cooperative",
    bullets: [
      "Built and maintained the cooperative's official website.",
      "Developed internal systems with Laravel, React, and Tailwind CSS.",
      "Provided IT support across main and satellite office locations.",
    ],
  },
  {
    period: "Oct 2024 — Sep 2026",
    title: "Administrative Officer",
    org: "People's Multi-Purpose Cooperative",
    bullets: [
      "Drafted policies, memorandums, and meeting documentation.",
      "Monitored share capital contributions and membership records.",
    ],
  },
  {
    period: "Oct 2024 — Sep 2026",
    title: "Board Secretary",
    org: "People's Multi-Purpose Cooperative",
    bullets: [
      "Prepared Board meeting minutes and official resolutions.",
      "Drafted Secretary Certificates and governance documentation.",
    ],
  },
];

const profile = [
  ["Education", "BS Computer Science, Business Analytics"],
  ["School", "Isabela State University"],
  ["Location", "Philippines · Open to Makati, BGC and Ortigas"],
  ["Certification", "NC II — Computer System Servicing"],
];

export default function Record() {
  return (
    <section
      id="experience"
      className="border-y border-border bg-surface2/35"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-8 sm:py-28">
        <SectionHeader
          eyebrow="Experience"
          title="Technical execution meets operations"
          copy="My work sits between software development, IT support, administration, and governance—giving me a practical view of how systems are actually used."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card h-fit rounded-[1.75rem] p-6 sm:p-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              Profile
            </p>

            <div className="mt-5 space-y-4">
              {profile.map(([label, value]) => (
                <div
                  key={label}
                  className="border-b border-border pb-4 last:border-none last:pb-0"
                >
                  <p className="text-xs text-muted">{label}</p>
                  <p className="mt-1 text-sm font-medium">{value}</p>
                </div>
              ))}
            </div>
          </motion.aside>

          <div className="space-y-4">
            {roles.map((role, index) => (
              <motion.article
                key={role.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="card rounded-[1.75rem] p-6 sm:p-7"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <p className="text-xs font-medium text-primary">
                      {role.period}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em]">
                      {role.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{role.org}</p>
                  </div>

                  <span className="inline-flex w-fit rounded-full border border-border px-2.5 py-1 text-[11px] text-muted">
                    0{index + 1}
                  </span>
                </div>

                <ul className="mt-5 space-y-2 text-sm leading-6 text-muted">
                  {role.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
