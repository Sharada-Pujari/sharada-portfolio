import { motion } from "framer-motion";
import { experience } from "../data/content";

export default function Experience() {
  return (
    <section id="experience" className="section-wrap py-20 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
      >
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
          What I have done so far
        </p>
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.9rem,4vw,2.7rem)] font-bold text-white">
          Professional Experience
        </h2>

        <div className="relative mt-12">
          <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-indigo-400 via-cyan-400 to-transparent sm:left-1/2 sm:-translate-x-px" />

          {experience.map((job) => (
            <div
              key={job.company}
              className="relative grid gap-4 pb-10 sm:grid-cols-2 sm:gap-10"
            >
              <div className="hidden sm:block sm:text-right sm:pr-10">
                <p className="pt-6 text-base font-semibold text-indigo-200">{job.duration}</p>
              </div>

              <div className="relative pl-12 sm:pl-10">
                <span className="absolute left-[0.55rem] top-7 h-5 w-5 rounded-full border-2 border-cyan-300 bg-[#050816] sm:left-[-0.65rem]" />
                <article className="card-hover rounded-2xl border border-indigo-400/20 bg-[#1d1836] p-6">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
                    {job.role}
                  </h3>
                  <p className="mt-1 text-base text-indigo-200">{job.company}</p>
                  <p className="mt-1 text-sm text-slate-400 sm:hidden">{job.duration}</p>
                  <ul className="mt-4 space-y-2.5 text-[0.98rem] text-slate-300">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
