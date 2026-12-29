"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Code2,
  Cpu,
  Database,
  Wrench,
} from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";

const GROUP_ICONS = [Code2, Cpu, Database, BarChart3, Wrench];

export default function Skills() {
  const [selected, setSelected] = useState<string>("All");
  const filters = ["All", ...SKILL_GROUPS.map((g) => g.title)];

  const visibleGroups =
    selected === "All"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.title === selected);

  return (
    <section id="skills" className="relative scroll-mt-20 px-6 py-24 sm:py-28">
      <div className="pointer-events-none absolute right-[10%] top-1/3 -z-10 h-[340px] w-[340px] rounded-full bg-violet-600/10 blur-[130px]" />

      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55 }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky-400">
              02 / Technical Stack
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Tools, frameworks &amp; foundations.
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => {
              const active = selected === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelected(filter)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    active
                      ? "border border-sky-400/50 bg-sky-500/15 text-sky-200"
                      : "border border-slate-400/15 bg-slate-900/50 text-slate-400 hover:border-slate-300/30 hover:text-slate-200"
                  }`}
                >
                  {filter === "Programming Languages"
                    ? "Languages"
                    : filter === "Backend & Databases"
                    ? "Backend & DB"
                    : filter === "Tools & Cloud Platforms"
                    ? "Tools & Cloud"
                    : filter}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group, idx) => {
            const originalIndex = SKILL_GROUPS.findIndex(
              (g) => g.title === group.title
            );
            const Icon = GROUP_ICONS[originalIndex] ?? Code2;
            const spanFull = selected !== "All" ? "md:col-span-2 lg:col-span-3" : "";

            return (
              <motion.div
                key={group.title}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`glass-card glass-card-hover rounded-2xl p-6 ${spanFull}`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-500/10 text-sky-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-white">
                    {group.title}
                  </h3>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item.name}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/15 bg-slate-950/55 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-400/35 hover:text-white"
                    >
                      {item.name}
                      {item.note && (
                        <span className="rounded bg-violet-500/15 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-violet-300">
                          {item.note}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
