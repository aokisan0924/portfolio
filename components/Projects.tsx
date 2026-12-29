"use client";

import { motion } from "framer-motion";
import FeaturedProject from "./FeaturedProject";

const projects: Array<{
  number: string;
  title: string;
  description: string;
  tags: string[];
  href?: string;
  featured?: boolean;
}> = [
  {
    number: "02",
    title: "Habi Weave",
    description: "Software development services website, with client enquiries, reviews, analytics and administrative tools. Habi Payroll is separately under development, with employee records, attendance, leave and loans; payroll calculation and payslips are planned.",
    tags: ["Website live", "Habi Payroll in development", "Laravel", "React"],
    href: "https://habiweave.com",
  },
  {
    number: "03",
    title: "Peoples Information System",
    description:
      "A cooperative management platform covering accounting, loans, member portals, and digital payment workflows.",
    tags: ["Laravel", "React", "Inertia.js", "PayMongo"],
    featured: true,
  },
  {
    number: "04",
    title: "PMPC Management System",
    description:
      "An HRIS for attendance, payroll, payslips, analytics, and internal notifications.",
    tags: ["Laravel", "React", "Inertia.js"],
  },
  {
    number: "05",
    title: "Peoples Coop IMS",
    description:
      "Multi-branch POS and inventory with FIFO costing, offline-capable checkout, GCash, and P&L reporting.",
    tags: ["Laravel", "TypeScript", "Inertia.js"],
  },
  {
    number: "06",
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

      <motion.article
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="card mt-5 rounded-[1.75rem] p-6 sm:p-8"
      >
        <p className="text-sm font-semibold text-primary">Active client engagement · Australia</p>
        <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight">
          Red Edge Property Institute (REPI)
        </h3>
        <a href="https://rededgepi.com.au/" target="_blank" rel="noopener noreferrer"
          className="focus-ring mt-3 inline-block text-sm font-semibold text-primary hover:underline">
          Visit REPI website <span aria-hidden="true">↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <p className="mt-3 max-w-3xl leading-7 text-muted">
          An integrated education platform designed around student administration, online presence and learning delivery.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            ["Corporate website", "Live", "Public-facing institute website."],
            ["Student Management System (SMS)", "Live", "Student and enrolment records, Xero invoicing, email workflows and reports."],
            ["Learning Management System (LMS)", "Under development", "Course content, assessments and learner progress."],
          ].map(([name, status, description]) => (
            <div key={name} className="rounded-2xl border border-border p-4">
              <span className="text-xs font-semibold text-primary">{status}</span>
              <h4 className="mt-2 font-semibold">{name}</h4>
              <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
            </div>
          ))}
        </div>
      </motion.article>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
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
                {project.href ? "Public project" : "Private project"}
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
            {project.href && (
              <a href={project.href} target="_blank" rel="noopener noreferrer"
                className="focus-ring mt-5 inline-block text-sm font-semibold text-primary hover:underline">
                View project ↗
              </a>
            )}
          </motion.article>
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
