import { motion } from "framer-motion";
import { Download, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { profile } from "../data/content";

export default function Hero() {
  return (
    <section id="home" className="section-wrap grid min-h-screen items-center gap-10 pb-16 pt-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:pt-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1.5 text-sm font-medium text-cyan-200">
          <Sparkles size={15} />
          Available for full-time opportunities
        </p>
        <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.6rem,7vw,4.6rem)] font-extrabold leading-[1.05] tracking-tight text-white">
          Sharada <span className="gradient-text">Pujari</span>
        </h1>
        <p className="mt-3 text-xl font-semibold text-indigo-200 sm:text-2xl">
          {profile.title}
        </p>
        <p className="mt-5 max-w-xl text-[1.08rem] leading-relaxed text-slate-300 sm:text-[1.15rem]">
          I&apos;m an AI Engineer passionate about building intelligent applications using
          Generative AI, Large Language Models, Retrieval-Augmented Generation (RAG), and
          modern software development technologies. I enjoy transforming real-world problems
          into practical AI-powered solutions.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 px-6 py-3 text-base font-semibold text-white no-underline shadow-lg shadow-indigo-500/25"
          >
            View My Projects
          </a>
          <a
            href={profile.resume}
            download
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-base font-semibold text-white no-underline hover:border-cyan-300/40"
          >
            <Download size={18} />
            Download Resume
          </a>
        </div>

        <div className="mt-7 flex items-center gap-3">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-white/5 text-cyan-200 no-underline transition hover:border-cyan-300/50"
          >
            <Linkedin size={20} />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-white/5 text-cyan-200 no-underline transition hover:border-cyan-300/50"
          >
            <Github size={20} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-white/5 text-cyan-200 no-underline transition hover:border-cyan-300/50"
          >
            <Mail size={20} />
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="relative mx-auto w-full max-w-md"
      >
        <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-indigo-500/30 via-fuchsia-500/20 to-cyan-400/30 blur-2xl" />
        <div className="relative overflow-hidden rounded-[1.6rem] border border-white/15 bg-gradient-to-br from-indigo-950 via-[#11152e] to-slate-950 p-2.5 shadow-2xl shadow-indigo-950/40 sm:p-3">
          <img
            src={`${profile.photo}?v=nogoggles`}
            alt="Sharada Pujari"
            className="aspect-[4/5] w-full rounded-[1.15rem] object-cover object-[center_12%]"
          />
          <div className="mt-2.5 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
            <p className="font-[family-name:var(--font-display)] text-sm font-semibold text-white">
              AI Intern @ 1Gen
            </p>
            <p className="text-sm text-slate-400">GenAI · RAG · LLM apps · FastAPI</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
