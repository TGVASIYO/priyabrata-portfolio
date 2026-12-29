"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { PROFILE } from "@/data/portfolio";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      `${message.trim()}\n\n— ${name.trim()}${
        email.trim() ? `\nReply to: ${email.trim()}` : ""
      }`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative scroll-mt-20 px-6 pb-20 pt-24 sm:pt-28">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[420px] bg-gradient-to-t from-sky-500/[0.06] via-violet-600/[0.04] to-transparent" />

      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-[32px] border border-slate-400/15 bg-gradient-to-br from-[#0e1526]/90 via-[#0a0f1d]/90 to-[#110f24]/90 p-7 backdrop-blur-xl sm:p-10 lg:p-12"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/60 to-transparent" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-500/15 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-sky-500/15 blur-[100px]" />

          <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            {/* Left Info */}
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky-400">
                05 / Contact
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
                Let&apos;s build something{" "}
                <span className="text-gradient">intelligent together.</span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400 sm:text-[15px]">
                Open to AI/ML collaborations, backend engineering projects,
                internships, and tech community conversations. Feel free to
                reach out directly.
              </p>

              <div className="mt-8 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-400/12 bg-slate-950/50 px-4 py-3.5">
                  <div className="flex items-center gap-3 text-sm text-slate-200">
                    <Mail className="h-4 w-4 text-sky-400" />
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="break-all hover:text-sky-300"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/15 bg-slate-900/70 px-2.5 py-1 text-[11px] font-medium text-slate-300 transition hover:border-sky-400/40 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-400/12 bg-slate-950/50 px-4 py-3.5 text-sm text-slate-200">
                  <Phone className="h-4 w-4 text-violet-400" />
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                    className="hover:text-violet-300"
                  >
                    {PROFILE.phone}
                  </a>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-400/12 bg-slate-950/50 px-4 py-3.5 text-sm text-slate-300">
                  <MapPin className="h-4 w-4 text-cyan-400" />
                  <span>{PROFILE.location} · VIT Bhopal University</span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={PROFILE.github.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-400/20 bg-slate-900/60 px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:border-sky-400/45 hover:text-white"
                >
                  <GithubIcon className="h-4 w-4 text-sky-400" />
                  GitHub ({PROFILE.github.handle})
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" />
                </a>
                <a
                  href={PROFILE.linkedin.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-400/20 bg-slate-900/60 px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:border-sky-400/45 hover:text-white"
                >
                  <LinkedinIcon className="h-4 w-4 text-sky-400" />
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" />
                </a>
              </div>
            </div>

            {/* Right Mailto Composer */}
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-400/12 bg-slate-950/55 p-6 sm:p-7"
            >
              <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-white">
                Send a quick message
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Opens your default email client pre-addressed to Priyabrata.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-slate-400"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full rounded-xl border border-slate-400/15 bg-[#070b14] px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-slate-400"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full rounded-xl border border-slate-400/15 bg-[#070b14] px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-slate-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Hi Priyabrata, I'd love to connect about..."
                    className="w-full resize-none rounded-xl border border-slate-400/15 bg-[#070b14] px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-12px_rgba(56,189,248,0.6)] transition hover:brightness-110"
                >
                  Compose Email
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
