import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { navLinks, profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 pb-10 pt-12">
      <div className="section-wrap">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-sm font-bold text-white">
                SP
              </span>
              <div>
                <p className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
                  Sharada Pujari
                </p>
                <p className="text-sm text-slate-400">AI Engineer | Generative AI Developer</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-400 no-underline hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 text-cyan-200 no-underline"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 text-cyan-200 no-underline"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 text-cyan-200 no-underline"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Sharada Pujari. All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-slate-300 no-underline hover:border-cyan-300/40"
          >
            <ArrowUp size={16} />
            Back to Top
          </a>
        </div>
      </div>
    </footer>
  );
}
