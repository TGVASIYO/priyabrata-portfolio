"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import {
  FEATURED_PROJECTS,
  OTHER_PROJECTS,
  type FeaturedProject,
} from "@/data/portfolio";
import ProjectModal from "./ProjectModal";

const STATUS_BADGE_MAP: Record<string, string> = {
  Completed: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
  "In Progress": "border-sky-400/30 bg-sky-500/10 text-sky-300",
  Proposed: "border-amber-400/30 bg-amber-500/10 text-amber-300",
  Exploring: "border-violet-400/30 bg-violet-500/10 text-violet-300",
};

export default function Projects() {
  const [activeProject, setActiveProject] = useState<FeaturedProject | null>(
    null
  );

  return (
    <section id="projects" className="relative scroll-mt-20 px-6 py-24 sm:py-28">
      <div className="pointer-events-none absolute left-[6%] top-[20%] -z-10 h-[380px] w-[380px] rounded-full bg-sky-500/10 blur-[140px]" />

      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky-400">
            03 / Featured Work
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Systems designed, integrated &amp; shipped.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-[15px]">
            Select any featured build to inspect its full technical architecture,
            module breakdown, and verified development status.
          </p>
        </motion.div>

        {/* Featured Alternating Cards */}
        <div className="space-y-8">
          {FEATURED_PROJECTS.map((project, idx) => {
            const reverse = idx % 2 === 1;
            const accentText =
              project.accent === "purple"
                ? "text-violet-300 border-violet-400/30 bg-violet-500/12"
                : project.accent === "cyan"
                ? "text-cyan-300 border-cyan-400/30 bg-cyan-500/12"
                : "text-sky-300 border-sky-400/30 bg-sky-500/12";

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.55, delay: 0.05 }}
                className="glass-card glass-card-hover group grid overflow-hidden rounded-3xl lg:grid-cols-12"
              >
                {/* Cover Image */}
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className={`relative block aspect-[16/10] w-full overflow-hidden bg-[#06080e] text-left lg:col-span-6 lg:aspect-auto ${
                    reverse ? "lg:order-2" : ""
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#06080e]/60 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-slate-300/20 bg-[#06080e]/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-200 backdrop-blur-md">
                    0{idx + 1} · {project.period}
                  </span>
                </button>

                {/* Project Info */}
                <div
                  className={`flex flex-col justify-between p-7 sm:p-9 lg:col-span-6 ${
                    reverse ? "lg:order-1" : ""
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full border px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider ${accentText}`}
                      >
                        {project.category}
                      </span>
                      <span className="rounded-full border border-slate-400/15 bg-slate-900/60 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-300">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold tracking-tight text-white sm:text-[28px]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-sky-300/90">
                      {project.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-slate-400">
                      {project.summary}
                    </p>

                    <ul className="mt-5 space-y-2 text-xs leading-relaxed text-slate-300">
                      {project.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-sky-400 to-violet-400" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 border-t border-slate-400/10 pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-slate-400/12 bg-slate-950/60 px-2.5 py-1 font-mono text-[10px] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-4">
                      <span className="text-xs text-slate-500">
                        Role:{" "}
                        <span className="text-slate-300">{project.role}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-sky-400/35 bg-sky-500/10 px-3.5 py-2 text-xs font-semibold text-sky-200 transition hover:bg-sky-500/20 hover:text-white"
                      >
                        Architecture
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Other Projects & Exploration */}
        <div className="mt-20">
          <div className="mb-8 flex items-center gap-2.5">
            <Sparkles className="h-4 w-4 text-violet-400" />
            <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-white">
              Other Work &amp; Exploration
            </h3>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {OTHER_PROJECTS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card glass-card-hover flex h-full flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {item.category}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                        STATUS_BADGE_MAP[item.status] ??
                        "border-slate-400/20 text-slate-300"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <h4 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 pt-3">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-400/12 bg-slate-950/55 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
