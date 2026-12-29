"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "./Projects";

const stack = [
  {
    title: "Frontend",
    items: ["React", "Inertia.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: ["Laravel", "PHP", "MySQL", "REST APIs"],
  },
  {
    title: "Integrations",
    items: ["PayMongo", "GCash", "Xero", "Email workflows", "Realtime notifications"],
  },
  {
    title: "Tooling",
    items: ["Git", "GitHub Actions", "Vercel", "VPS deployment", "Vite", "PHPUnit / Pest"],
  },
  {
    title: "AI-assisted development",
    items: ["ChatGPT", "OpenAI Codex", "Claude Code"],
  },
];

export default function Stack() {
  return (
    <section id="stack" className="mx-auto max-w-6xl px-4 py-20 sm:px-8 sm:py-28">
      <SectionHeader
        eyebrow="Stack"
        title="A practical full-stack toolkit"
        copy="Tools I use to ship maintainable systems quickly, with a strong preference for simple architecture and dependable workflows."
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stack.map((group, index) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="card rounded-[1.5rem] p-5"
          >
            <h3 className="font-display text-lg font-semibold">
              {group.title}
            </h3>

            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-surface2 px-3 py-1.5 text-xs font-medium text-muted"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}