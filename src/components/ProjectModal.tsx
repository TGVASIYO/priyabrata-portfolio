"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  Layers,
  Wrench,
  X,
} from "lucide-react";
import type { FeaturedProject } from "@/data/portfolio";

interface ProjectModalProps {
  project: FeaturedProject | null;
  onClose: () => void;
}

const STATE_STYLES = {
  Implemented: {
    pill: "border-emerald-400/30 bg-emerald-500/12 text-emerald-300",
    Icon: CheckCircle2,
  },
  Experimental: {
    pill: "border-amber-400/30 bg-amber-500/12 text-amber-300",
    Icon: FlaskConical,
  },
  "In Development": {
    pill: "border-sky-400/30 bg-sky-500/12 text-sky-300",
    Icon: Wrench,
  },
};

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#03050a]/80 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} details`}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-400/20 bg-[#0a0f1c] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.95)]"
          >
            {/* Cover Banner */}
            <div className="relative aspect-[16/8] w-full overflow-hidden border-b border-slate-400/10 bg-[#06080e]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt={project.imageAlt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1c] via-[#0a0f1c]/35 to-transparent" />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/20 bg-[#06080e]/75 text-slate-200 backdrop-blur-md transition hover:border-sky-400/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="absolute bottom-5 left-6 right-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-sky-400/35 bg-sky-500/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-sky-200">
                    {project.category}
                  </span>
                  <span className="rounded-full border border-slate-300/20 bg-slate-900/75 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-300">
                    {project.status}
                  </span>
                </div>
                <h3 className="mt-2.5 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-white sm:text-3xl">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-300">{project.subtitle}</p>
              </div>
            </div>

            {/* Body */}
            <div className="space-y-7 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-400/12 bg-slate-950/50 px-4 py-3 text-xs">
                <div>
                  <span className="font-mono uppercase tracking-wider text-slate-500">
                    Role:{" "}
                  </span>
                  <span className="font-medium text-slate-200">
                    {project.role}
                  </span>
                </div>
                {project.tagline && (
                  <span className="italic text-violet-300">
                    &ldquo;{project.tagline}&rdquo;
                  </span>
                )}
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-sky-400">
                  Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {project.longDescription}
                </p>
              </div>

              {/* Pipeline Flow */}
              {project.architectureFlow && (
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-sky-400">
                    Architecture Pipeline
                  </h4>
                  <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                    {project.architectureFlow.map((step, i) => (
                      <div
                        key={step}
                        className="relative flex flex-col justify-between rounded-xl border border-sky-400/20 bg-sky-500/[0.07] p-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] font-semibold text-sky-400">
                            0{i + 1}
                          </span>
                          {i < project.architectureFlow!.length - 1 && (
                            <ArrowRight className="hidden h-3 w-3 text-slate-500 sm:inline" />
                          )}
                        </div>
                        <span className="mt-2 font-mono text-[11px] leading-snug text-sky-100">
                          {step}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Modality Status Matrix (DeepShield AI) */}
              {project.modalityStatus && (
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-sky-400">
                    Detection Module Status
                  </h4>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    {project.modalityStatus.map((mod) => {
                      const style = STATE_STYLES[mod.state];
                      const Icon = style.Icon;
                      return (
                        <div
                          key={mod.label}
                          className="rounded-2xl border border-slate-400/12 bg-slate-950/55 p-4"
                        >
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${style.pill}`}
                          >
                            <Icon className="h-3 w-3" />
                            {mod.state}
                          </span>
                          <p className="mt-2.5 text-sm font-semibold text-white">
                            {mod.label}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-400">
                            {mod.detail}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Module Groups (GENESIS 2026) */}
              {project.moduleGroups && (
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-sky-400">
                    Modules Delivered
                  </h4>
                  <div className="mt-3 grid gap-4 sm:grid-cols-2">
                    {project.moduleGroups.map((group) => (
                      <div
                        key={group.code}
                        className="rounded-2xl border border-slate-400/12 bg-slate-950/55 p-5"
                      >
                        <div className="flex items-center gap-2">
                          <span className="rounded-md border border-cyan-400/30 bg-cyan-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-cyan-300">
                            {group.code}
                          </span>
                          <h5 className="text-sm font-semibold text-white">
                            {group.title}
                          </h5>
                        </div>
                        <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                          {group.items.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-400" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Responsibilities */}
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-sky-400">
                  Key Responsibilities
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-slate-300">
                  {project.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Layers className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Table */}
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-sky-400">
                  Technology Stack
                </h4>
                <div className="mt-3 divide-y divide-slate-400/10 overflow-hidden rounded-2xl border border-slate-400/12 bg-slate-950/45">
                  {project.stack.map((row) => (
                    <div
                      key={row.category}
                      className="flex flex-col justify-between gap-1 px-4 py-2.5 text-xs sm:flex-row sm:items-center"
                    >
                      <span className="font-mono text-slate-400">
                        {row.category}
                      </span>
                      <span className="font-medium text-slate-100">
                        {row.tech}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
