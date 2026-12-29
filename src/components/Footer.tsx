import { PROFILE } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-slate-400/10 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row">
        <p>
          © 2026{" "}
          <span className="font-medium text-slate-300">{PROFILE.name}</span>.
          Built with Next.js, Tailwind CSS &amp; Framer Motion.
        </p>
        <div className="flex items-center gap-5">
          <a href="#home" className="transition hover:text-sky-400">
            Back to top
          </a>
          <a
            href={PROFILE.github.url}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-sky-400"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin.url}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-sky-400"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
