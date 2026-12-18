import { motion } from "framer-motion";
import { Brain, Briefcase, GraduationCap } from "lucide-react";

const cards = [
  {
    icon: GraduationCap,
    title: "B.Tech",
    text: "Computer Science Engineering (AI & ML)",
  },
  {
    icon: Briefcase,
    title: "10+ Months",
    text: "Internship Experience",
  },
  {
    icon: Brain,
    title: "AI Engineering",
    text: "Professional Focus",
  },
];

export default function About() {
  return (
    <section id="about" className="section-wrap py-20 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
      >
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
          About Me
        </p>
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.9rem,4vw,2.7rem)] font-bold text-white">
          Building practical AI that ships
        </h2>
        <div className="mt-5 max-w-3xl space-y-4 text-[1.08rem] leading-relaxed text-slate-300">
          <p>
            I am a Computer Science Engineering graduate specializing in Artificial Intelligence
            and Machine Learning, with practical experience as an AI Intern at 1Gen.
          </p>
          <p>
            I have worked on Generative AI applications, LLM integrations, backend API
            development, and frontend development. My interests include building intelligent
            systems, developing RAG-based applications, and creating AI-powered solutions that
            solve real-world problems.
          </p>
          <p>
            I am continuously learning and exploring new technologies in AI and software
            engineering.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.title}
              className="card-hover glass rounded-2xl p-5"
            >
              <card.icon className="mb-3 text-cyan-300" size={26} />
              <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
                {card.title}
              </h3>
              <p className="mt-1 text-[0.98rem] text-slate-400">{card.text}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
