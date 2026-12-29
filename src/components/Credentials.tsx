"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, Users } from "lucide-react";
import {
  CAMPUS_ACTIVITIES,
  CERTIFICATIONS,
  EDUCATION,
} from "@/data/portfolio";

export default function Credentials() {
  return (
    <section id="credentials" className="relative scroll-mt-20 px-6 py-24 sm:py-28">
      <div className="pointer-events-none absolute right-[8%] top-[18%] -z-10 h-[320px] w-[320px] rounded-full bg-sky-500/10 blur-[130px]" />

      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky-400">
            04 / Credentials &amp; Involvement
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Education, certifications &amp; campus teams.
          </h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Education Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-3xl p-7"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/12 text-sky-400">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-white">
                Education
              </h3>
            </div>

            <div className="relative space-y-6 border-l border-slate-400/15 pl-6">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="relative">
                  <span
                    className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#06080e] ${
                      edu.current
                        ? "bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]"
                        : "bg-slate-600"
                    }`}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      {edu.period}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                        edu.current
                          ? "border-sky-400/35 bg-sky-500/15 text-sky-200"
                          : "border-slate-400/15 bg-slate-900/60 text-slate-300"
                      }`}
                    >
                      {edu.score}
                    </span>
                  </div>
                  <h4 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-white">
                    {edu.degree}
                  </h4>
                  <p className="mt-0.5 text-sm text-sky-300/90">
                    {edu.institution}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{edu.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications & Learning */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass-card rounded-3xl p-7"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/12 text-violet-400">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-white">
                Certifications &amp; Learning
              </h3>
            </div>

            <div className="space-y-4">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-2xl border border-slate-400/12 bg-slate-950/45 p-5 transition hover:border-violet-400/30"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-violet-300">
                      {cert.issuer} · {cert.year}
                    </span>
                    <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                      {cert.badge}
                    </span>
                  </div>
                  <h4 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-[15px] font-semibold leading-snug text-white">
                    {cert.title}
                  </h4>
                  <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-400">
                    {cert.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-violet-400" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Campus Involvement */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-8"
        >
          <div className="mb-5 flex items-center gap-2.5">
            <Users className="h-4 w-4 text-sky-400" />
            <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-white">
              Campus Communities &amp; Teams · VIT Bhopal
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CAMPUS_ACTIVITIES.map((act) => (
              <div
                key={act.org}
                className="glass-card glass-card-hover rounded-2xl p-5"
              >
                <span className="font-mono text-[10px] uppercase tracking-wider text-sky-400">
                  {act.role}
                </span>
                <h4 className="mt-1.5 font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-white">
                  {act.org}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {act.note}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
