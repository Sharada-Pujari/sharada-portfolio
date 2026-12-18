import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="section-wrap py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="card-hover glass rounded-2xl p-6 sm:p-8"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-indigo-500/20 text-cyan-300">
            <GraduationCap size={28} />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-300">
              Education
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
              Bachelor of Technology (B.Tech)
            </h2>
            <p className="mt-2 text-[1.05rem] text-slate-300">
              Computer Science Engineering — Artificial Intelligence and Machine Learning
            </p>
            <p className="mt-1 text-base text-indigo-200">
              KIT&apos;s College of Engineering, Kolhapur
            </p>
            <p className="mt-2 text-sm text-slate-400">CGPA 8.58/10 · 2022 – 2026</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
