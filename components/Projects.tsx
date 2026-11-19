"use client";

import { motion } from "framer-motion";
import FeaturedProject from "./FeaturedProject";

const projects = [
  {
    number: "02",
    title: "Peoples Information System",
    description:
      "A cooperative management platform covering accounting, loans, member portals, and digital payment workflows.",
    tags: ["Laravel", "React", "Inertia.js", "PayMongo"],
    href: "https://github.com/aokisan0924/peoples-information-system",
    featured: true,
  },
  {
    number: "03",
    title: "PMPC Management System",
    description:
      "An HRIS for attendance, payroll, payslips, analytics, and internal notifications.",
    tags: ["Laravel", "React", "Inertia.js"],
    href: "https://github.com/aokisan0924/pmpc-mngnt-system",
  },
  {
    number: "04",
    title: "Peoples Coop IMS",
    description:
      "Multi-branch POS and inventory with FIFO costing, offline-capable checkout, GCash, and P&L reporting.",
    tags: ["Laravel", "TypeScript", "Inertia.js"],
    href: "https://github.com/aokisan0924/peoples-coop-ims",
  },
  {
    number: "05",
    title: "LarsBible",
    description:
      "A focused Bible web application for exploring scripture through a clean, fast interface.",
    tags: ["Laravel", "React", "Inertia.js"],
    href: "https://github.com/aokisan0924/larsbible",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-20 sm:px-8 sm:py-28">
      <SectionHeader
        eyebrow="Selected work"
        title="Systems built for real use"
        copy="A selection of production and personal projects focused on reliability, operations, and business workflows."
      />

      <FeaturedProject />

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {projects.map((project, index) => (
          <motion.a
            key={project.title}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
            className={`group card rounded-[1.75rem] p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/35 ${
              project.featured ? "md:col-span-2 md:p-8" : ""
            }`}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-xs text-muted">
                PROJECT {project.number}
              </span>
              <span className="rounded-full border border-border px-2.5 py-1 text-[11px] font-medium text-muted">
                View repo ↗
              </span>
            </div>

            <h3
              className={`mt-8 font-display font-semibold tracking-[-0.02em] transition group-hover:text-primary ${
                project.featured ? "text-3xl sm:text-4xl" : "text-2xl"
              }`}
            >
              {project.title}
            </h3>

            <p
              className={`mt-3 max-w-2xl leading-7 text-muted ${
                project.featured ? "text-base sm:text-lg" : "text-sm"
              }`}
            >
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-surface2 px-3 py-1.5 text-xs font-medium text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-semibold text-primary">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
        {title}
      </h2>
      {copy && (
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
          {copy}
        </p>
      )}
    </div>
  );
}
