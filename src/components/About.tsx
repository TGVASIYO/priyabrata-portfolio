"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Mic, Server } from "lucide-react";
import { PILLARS, PROFILE, STATS } from "@/data/portfolio";

const ICONS = [BrainCircuit, Mic, Server];

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-20 px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky-400">
            01 / About Me
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Engineering intelligent solutions from model to API.
          </h2>
        </motion.div>

        {/* Stats Row */}
        <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="glass-card glass-card-hover rounded-2xl p-5"
            >
              <p className="font-[family-name:var(--font-space-grotesk)] text-3xl font-semibold tracking-tight text-gradient">
                {stat.value}
              </p>
              <p className="mt-1.5 text-sm font-medium text-slate-100">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">{stat.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* Bio + Focus Pillars */}
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55 }}
            className="glass-card rounded-3xl p-7 sm:p-8"
          >
            <div className="space-y-4 text-[15px] leading-relaxed text-slate-300">
              {PROFILE.aboutParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-2 border-t border-slate-400/10 pt-6">
              {PROFILE.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-sky-400/20 bg-sky-500/[0.07] px-3.5 py-1 text-xs font-medium text-sky-300"
                >
                  {interest}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="flex flex-col gap-4">
            {PILLARS.map((pillar, idx) => {
              const Icon = ICONS[idx];
              const iconStyle =
                pillar.accent === "purple"
                  ? "text-violet-400 bg-violet-500/12 border-violet-400/25"
                  : pillar.accent === "cyan"
                  ? "text-cyan-400 bg-cyan-500/12 border-cyan-400/25"
                  : "text-sky-400 bg-sky-500/12 border-sky-400/25";
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="glass-card glass-card-hover flex items-start gap-4 rounded-2xl p-5"
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${iconStyle}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
