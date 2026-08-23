"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./Projects";

const groups = [
  {
    label: "Frontend",
    items: ["React", "Inertia.js", "Tailwind CSS", "TypeScript", "JavaScript"],
  },
  {
    label: "Backend",
    items: ["Laravel", "PHP", "MySQL", "REST APIs"],
  },
  {
    label: "Payments & Integrations",
    items: ["PayMongo", "GCash", "Real-time notifications"],
  },
  {
    label: "Tooling",
    items: ["Git & GitHub", "Vercel", "Offline-first UX"],
  },
];

export default function Stack() {
  return (
    <section id="stack" className="max-w-6xl mx-auto px-6 sm:px-10 py-24">
      <SectionHeading eyebrow="Stack" title="Runtime dependencies" />

      <div className="mt-12 grid sm:grid-cols-2 gap-x-12 gap-y-10">
        {groups.map((g, gi) => (
          <div key={g.label}>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted mb-4">
              {g.label}
            </p>
            <div className="flex flex-wrap gap-3">
              {g.items.map((item, i) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.35, delay: (gi * 5 + i) * 0.03 }}
                  whileHover={{ borderColor: "rgba(45,226,230,0.6)", color: "#2DE2E6" }}
                  className="font-mono text-xs sm:text-sm uppercase tracking-wide border border-edge text-text/80 px-3.5 py-2 rounded-md bg-panel/40"
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}