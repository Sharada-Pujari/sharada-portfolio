import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { certifications } from "../data/content";

export default function Certifications() {
  return (
    <section id="certifications" className="section-wrap py-20 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
      >
        <p className="mb-2 text-center text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
          Recognition
        </p>
        <h2 className="text-center font-[family-name:var(--font-display)] text-[clamp(1.9rem,4vw,2.7rem)] font-bold text-white">
          Certifications & Achievements
        </h2>
        <div className="mx-auto mt-2 h-1 w-28 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-300" />

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {certifications.map((cert) => (
            <article
              key={cert.title}
              className="card-hover glass flex flex-col rounded-2xl p-6"
            >
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-white">
                <Award size={22} />
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-white sm:text-xl">
                {cert.title}
              </h3>
              <p className="mt-1 text-base font-medium text-indigo-200">{cert.issuer}</p>
              <p className="mt-3 flex-1 text-[0.98rem] leading-relaxed text-slate-400">
                {cert.description}
              </p>
              <a
                href={cert.file}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white no-underline hover:border-cyan-300/50"
              >
                <ExternalLink size={15} />
                View Certificate
              </a>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
