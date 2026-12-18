import { motion } from "framer-motion";
import { skillGroups } from "../data/content";

export default function Skills() {
  return (
    <section id="skills" className="section-wrap py-20 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
      >
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
          Skills & Expertise
        </p>
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.9rem,4vw,2.7rem)] font-bold">
          <span className="gradient-text">Technical Skills</span>
        </h2>
        <p className="mt-3 max-w-2xl text-[1.05rem] text-slate-400">
          Tools and technologies I use to design, build, and ship AI systems.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.title} className="card-hover glass rounded-2xl p-6">
              <h3 className="mb-4 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <span key={item} className="skill-pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
