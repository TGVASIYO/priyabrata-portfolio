"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { PROFILE } from "@/data/portfolio";

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-x-clip px-6 pb-16 pt-24 sm:pt-28"
    >
      {/* Ambient background glow + masked grid */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-tech-grid absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_30%,black,transparent)]" />
        <div className="absolute left-[12%] top-[8%] h-[420px] w-[420px] rounded-full bg-sky-500/14 blur-[120px]" />
        <div className="absolute right-[8%] top-[18%] h-[380px] w-[380px] rounded-full bg-violet-600/14 blur-[130px]" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.22fr_0.78fr] lg:gap-16">
        {/* Left: Primary Headline & Actions */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/[0.08] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-sky-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
            </span>
            Portfolio 2026 · VIT Bhopal
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="mt-6 font-mono text-sm tracking-wide text-slate-400"
          >
            {PROFILE.name} — {PROFILE.role}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-3 font-[family-name:var(--font-space-grotesk)] text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-slate-50 sm:text-5xl lg:text-[62px]"
          >
            Building intelligent systems with{" "}
            <span className="text-gradient">AI &amp; Engineering.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-[17px]"
          >
            {PROFILE.shortIntro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28 }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_-12px_rgba(56,189,248,0.65)] transition hover:brightness-110"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-400/20 bg-slate-900/55 px-6 py-3 text-sm font-medium text-slate-200 backdrop-blur-md transition hover:border-sky-400/45 hover:bg-slate-800/70 hover:text-white"
            >
              Contact Me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.36 }}
            className="mt-10 flex flex-wrap items-center gap-3 border-t border-slate-400/10 pt-6"
          >
            <a
              href={PROFILE.github.url}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-400/15 bg-slate-900/45 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-sky-400/40 hover:text-white"
            >
              <GithubIcon className="h-3.5 w-3.5 text-sky-400" />
              {PROFILE.github.handle}
            </a>
            <a
              href={PROFILE.linkedin.url}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-400/15 bg-slate-900/45 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-sky-400/40 hover:text-white"
            >
              <LinkedinIcon className="h-3.5 w-3.5 text-sky-400" />
              LinkedIn
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-400/15 bg-slate-900/45 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-violet-400/40 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Email copied
                </>
              ) : (
                <>
                  <Mail className="h-3.5 w-3.5 text-violet-400" />
                  <span className="hidden sm:inline">{PROFILE.email}</span>
                  <span className="sm:hidden">Copy Email</span>
                  <Copy className="h-3 w-3 text-slate-500" />
                </>
              )}
            </button>
          </motion.div>
        </div>

        {/* Right: Glass Identity Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18 }}
          className="relative mx-auto w-full max-w-sm lg:mx-0 lg:ml-auto"
        >
          <div className="pointer-events-none absolute -inset-px rounded-[28px] bg-gradient-to-br from-sky-500/35 via-transparent to-violet-500/35 opacity-80 blur-[1px]" />
          <div className="glass-card relative overflow-hidden rounded-[27px] p-5">
            {/* Subtle top beam */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/60 to-transparent" />

            {/* Profile Portrait */}
            <div className="relative flex justify-center pt-1">
              <div className="pointer-events-none absolute inset-x-10 top-4 bottom-2 rounded-full bg-gradient-to-tr from-sky-500/25 to-violet-500/25 blur-2xl" />
              {PROFILE.avatarUrl ? (
                <div className="relative aspect-[3/3.9] w-[205px] overflow-hidden rounded-2xl border border-sky-400/30 bg-black shadow-[0_18px_45px_-18px_rgba(56,189,248,0.55)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={PROFILE.avatarUrl}
                    alt={PROFILE.name}
                    className="h-full w-full object-cover object-[50%_72%]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                  <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
                </div>
              ) : (
                <div className="relative flex h-[200px] w-[200px] items-center justify-center rounded-2xl border border-sky-400/30 bg-gradient-to-br from-sky-500/20 via-[#0e1526] to-violet-500/25">
                  <span className="font-[family-name:var(--font-space-grotesk)] text-4xl font-bold tracking-tight text-gradient">
                    {PROFILE.initials}
                  </span>
                </div>
              )}
            </div>

            {/* Identity Text (cleanly below portrait) */}
            <div className="mt-4 text-center">
              <p className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold leading-tight text-white">
                {PROFILE.name}
              </p>
              <div className="mt-1 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 text-[11px]">
                <span className="font-medium text-sky-300">
                  Integrated M.Tech · AI
                </span>
                <span className="text-slate-600">•</span>
                <span className="inline-flex items-center gap-1 text-slate-400">
                  <MapPin className="h-3 w-3 text-sky-400/80" />
                  {PROFILE.location}
                </span>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-400/12 bg-slate-950/50 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                  CGPA
                </p>
                <p className="mt-1 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-white">
                  {PROFILE.cgpa}
                </p>
                <p className="text-[11px] text-slate-400">VIT Bhopal</p>
              </div>
              <div className="rounded-xl border border-slate-400/12 bg-slate-950/50 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                  Focus
                </p>
                <p className="mt-1 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-sky-300">
                  AI/ML
                </p>
                <p className="text-[11px] text-slate-400">GenAI &amp; Backend</p>
              </div>
            </div>

            {/* Active Systems preview */}
            <div className="mt-3.5 rounded-xl border border-slate-400/12 bg-slate-950/45 p-3.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                  <Sparkles className="h-3 w-3 text-violet-400" />
                  Featured Systems
                </span>
                <span className="font-mono text-[10px] text-emerald-400">
                  Active
                </span>
              </div>
              <ul className="mt-3 space-y-2 text-xs text-slate-300">
                <li className="flex items-center justify-between">
                  <span>DeepShield AI</span>
                  <span className="font-mono text-[10px] text-sky-400">
                    PyTorch · FastAPI
                  </span>
                </li>
                <li className="flex items-center justify-between">
                  <span>AURA Assistant</span>
                  <span className="font-mono text-[10px] text-violet-400">
                    Ollama · STT/TTS
                  </span>
                </li>
                <li className="flex items-center justify-between">
                  <span>GENESIS 2026</span>
                  <span className="font-mono text-[10px] text-cyan-400">
                    M3 &amp; M7 APIs
                  </span>
                </li>
              </ul>
            </div>

            <p className="mt-3.5 text-center font-mono text-[11px] leading-relaxed text-slate-500">
              &ldquo;{PROFILE.tagline}&rdquo;
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
