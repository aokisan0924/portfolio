"use client";

import { motion } from "framer-motion";

type Entry = {
  no: string;
  name: string;
  desc: string;
  tags: string[];
  status: "IN PROD" | "LIVE" | "PERSONAL";
  href: string;
};

const entries: Entry[] = [
  {
    no: "01",
    name: "Peoples Information System",
    desc: "Full-stack cooperative management platform — automated accounting, loan management, member portals, and PayMongo-integrated payments.",
    tags: ["Laravel", "React", "Inertia.js", "PayMongo"],
    status: "IN PROD",
    href: "https://github.com/aokisan0924/peoples-information-system",
  },
  {
    no: "02",
    name: "PMPC Management System",
    desc: "Full-stack HRIS built for People's Multi-Purpose Cooperative — daily time records, payroll, payslips, analytics, and real-time notifications.",
    tags: ["Laravel", "React", "Inertia.js"],
    status: "IN PROD",
    href: "https://github.com/aokisan0924/pmpc-mngnt-system",
  },
  {
    no: "03",
    name: "Peoples Coop IMS",
    desc: "Multi-branch POS & inventory system for a cooperative store — FIFO costing, offline-capable checkout, GCash integration, and full P&L reporting.",
    tags: ["Laravel", "Inertia.js", "TypeScript"],
    status: "IN PROD",
    href: "https://github.com/aokisan0924/peoples-coop-ims",
  },
  {
    no: "04",
    name: "LarsBible",
    desc: "A Bible web application for exploring scripture through a fast, modern interface — a personal project built outside the day job.",
    tags: ["Laravel", "React", "Inertia.js"],
    status: "PERSONAL",
    href: "https://github.com/aokisan0924/larsbible",
  },
];

const statusColor: Record<Entry["status"], string> = {
  "IN PROD": "text-mint border-mint/40 bg-mint/5",
  LIVE: "text-mint border-mint/40 bg-mint/5",
  PERSONAL: "text-violet border-violet/40 bg-violet/5",
};

export default function Projects() {
  return (
    <section id="entries" className="max-w-6xl mx-auto px-6 sm:px-10 py-24">
      <SectionHeading eyebrow="Systems" title="Deployed & running" />

      <div className="mt-12 grid sm:grid-cols-2 gap-5">
        {entries.map((entry, i) => (
          <motion.a
            key={entry.no}
            href={entry.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            whileHover={{ y: -4 }}
            className="hud-frame group relative rounded-xl border border-edge bg-panel/50 backdrop-blur-sm p-6 hover:border-cyan/50 hover:shadow-glow transition-all focus-ring"
          >
            <span className="hud-corner-tr" />
            <span className="hud-corner-bl" />

            <div className="flex items-start justify-between gap-3">
              <span className="font-mono text-xs text-cyan">{entry.no}</span>
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.15em] border rounded-full px-2.5 py-1 whitespace-nowrap ${statusColor[entry.status]}`}
              >
                {entry.status}
              </span>
            </div>

            <h3 className="mt-4 font-display text-xl sm:text-2xl font-semibold group-hover:text-cyan transition-colors">
              {entry.name}
            </h3>
            <p className="mt-2 text-muted leading-relaxed text-sm">
              {entry.desc}
            </p>
            <div className="mt-4 flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-wide">
              {entry.tags.map((t) => (
                <span
                  key={t}
                  className="border border-edge rounded-full px-2.5 py-1 text-muted"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="flex items-end justify-between gap-6 flex-wrap">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan mb-3">
          {eyebrow}
        </p>
        <h2 className="font-display text-4xl sm:text-5xl font-bold text-text">
          {title}
        </h2>
      </div>
    </div>
  );
}