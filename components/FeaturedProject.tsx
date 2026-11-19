"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const BASE = "/projects/blir-hrms";

const shots = [
  { file: "dashboard.png", label: "Dashboard", caption: "Action queue, live KPIs and ApexCharts for managers." },
  { file: "timesheet.png", label: "Timesheet", caption: "Per-client time tracker with quarter-hour rounding (Melbourne time)." },
  { file: "employees.png", label: "Employees", caption: "Staff records with live Busy / Active / Idle / Offline status." },
  { file: "payroll-run.png", label: "Payroll", caption: "Fortnightly pay runs in AUD, paid out in pesos, with a Wise batch CSV." },
  { file: "invoices.png", label: "Invoicing", caption: "Client invoices built from timesheet hours, plus 10% GST." },
  { file: "reports.png", label: "Reports", caption: "Five reports with CSV and PDF export." },
];

const features = [
  "Native DTR / timesheets with multi-client days and approval flow",
  "Leave, birthday leave and tenure-based balances",
  "Fortnightly payroll (AUD → PHP), payslip PDFs, Wise payouts",
  "Client invoicing: Draft → Approved → Sent → Paid",
  "Cash advances, salary loans, health plan claims and benefits",
  "Audit log, email + in-app notifications, encrypted bank details",
  "Nightly encrypted backups to Google Drive, hardened VPS deploy",
];

const stack = ["Laravel 13", "React 19", "TypeScript", "Inertia.js", "Tailwind CSS", "daisyUI", "ApexCharts", "MySQL 8"];

export default function FeaturedProject() {
  const [active, setActive] = useState(0);
  const [demoOpen, setDemoOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const shot = shots[active];

  useEffect(() => {
    if (!demoOpen) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDemoOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [demoOpen]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.45 }}
      className="card mt-10 overflow-hidden rounded-[1.75rem]"
    >
      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1.35fr] lg:gap-10">
        <div className="flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs text-muted">PROJECT 01 · FEATURED</span>
            <span className="rounded-full border border-border px-2.5 py-1 text-[11px] font-medium text-muted">
              Private client project · 2026
            </span>
          </div>

          <h3 className="mt-8 font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
            BLIR HRMS
          </h3>
          <p className="mt-2 text-sm font-medium text-primary">
            HR, Payroll &amp; Loan Management for The Business Ladies in Red
          </p>
          <p className="mt-4 text-base leading-7 text-muted">
            An in-house system for an Australian virtual-assistant agency with staff in the
            Philippines. It replaced spreadsheets and Trello cards with one place for timesheets,
            leave, payroll, client invoicing, loans and health benefits — live in production.
          </p>

          <ul className="mt-6 space-y-2 text-sm leading-6 text-muted">
            {features.map((f) => (
              <li key={f} className="flex gap-2.5">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {stack.map((tag) => (
              <span key={tag} className="rounded-full bg-surface2 px-3 py-1.5 text-xs font-medium text-muted">
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-8">
            <button
              type="button"
              onClick={() => setDemoOpen(true)}
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            >
              <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11.24-6.86a1 1 0 0 0 0-1.72L9.5 4.28A1 1 0 0 0 8 5.14Z" />
              </svg>
              Watch demo
            </button>
            <a
              href={`${BASE}/${shot.file}`}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition hover:border-primary/40 hover:text-primary"
            >
              Full-size screenshot ↗
            </a>
          </div>
        </div>

        <div>
          <div className="overflow-hidden rounded-2xl border border-border bg-surface2 shadow-card">
            <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3 truncate font-mono text-[11px] text-muted">hrms · {shot.label.toLowerCase()}</span>
            </div>
            <div className="relative aspect-[16/10]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={shot.file}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={`${BASE}/${shot.file}`}
                    alt={`BLIR HRMS ${shot.label} screen`}
                    fill
                    sizes="(min-width: 1024px) 640px, 100vw"
                    className="object-cover object-top"
                    priority={active === 0}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <p className="mt-3 min-h-[1.5rem] text-sm text-muted">{shot.caption}</p>

          <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6" role="tablist" aria-label="Screenshots">
            {shots.map((s, i) => (
              <button
                key={s.file}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={s.label}
                onClick={() => setActive(i)}
                className={`focus-ring group relative overflow-hidden rounded-lg border transition ${
                  i === active ? "border-primary ring-2 ring-primary/30" : "border-border opacity-70 hover:opacity-100"
                }`}
              >
                <span className="relative block aspect-[16/10]">
                  <Image src={`${BASE}/${s.file}`} alt="" fill sizes="120px" className="object-cover object-top" />
                </span>
                <span className="block truncate bg-surface px-1.5 py-1 text-[10px] font-medium text-muted">{s.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {demoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4"
            onClick={() => setDemoOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="BLIR HRMS demo video"
          >
            <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setDemoOpen(false)}
                className="focus-ring absolute -top-11 right-0 rounded-full bg-white/10 px-3 py-1.5 text-sm font-medium text-white hover:bg-white/20"
              >
                Close ✕
              </button>
              <video
                className="w-full rounded-xl shadow-2xl"
                src={`${BASE}/demo.webm`}
                poster={`${BASE}/dashboard.png`}
                controls
                autoPlay
                muted
                playsInline
              />
              <p className="mt-3 text-center text-xs text-white/70">
                Walkthrough recorded on a local copy with demo data. Names and figures are not real.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
