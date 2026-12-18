import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { projects, type Project } from "../data/content";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="projects" className="section-wrap py-20 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55 }}
      >
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
          Featured Projects
        </p>
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.9rem,4vw,2.7rem)] font-bold text-white">
          Real-world AI solutions
        </h2>
        <p className="mt-3 max-w-2xl text-[1.05rem] text-slate-400">
          Some of the AI-powered applications and software solutions I&apos;ve worked on.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="card-hover overflow-hidden rounded-2xl border border-white/10 bg-[#11152e]"
            >
              <div
                className={`grid h-36 place-items-center bg-gradient-to-br ${project.accent} px-4`}
              >
                <span className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-slate-950/80 sm:text-4xl">
                  {project.category.split(" ")[0].toUpperCase()}
                </span>
              </div>
              <div className="p-5">
                <p className="text-sm font-medium text-cyan-300">{project.category}</p>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                  {project.name}
                </h3>
                <p className="mt-2 text-[0.98rem] leading-relaxed text-slate-400">
                  {project.short}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span key={tech} className="skill-pill text-[0.82rem]">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActive(project)}
                    className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900"
                  >
                    View Details
                  </button>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white no-underline"
                    >
                      <Github size={15} />
                      GitHub
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/40 px-4 py-2 text-sm font-semibold text-cyan-200 no-underline"
                    >
                      <ExternalLink size={15} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </motion.div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
