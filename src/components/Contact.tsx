import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { profile } from "../data/content";

export default function Contact() {
  const [status, setStatus] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const subject = String(data.get("subject") || "");
    const message = String(data.get("message") || "");

    const body = encodeURIComponent(
      `Hi Sharada,\n\n${message}\n\n— ${name}\n${email}`
    );
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(subject || "Portfolio inquiry")}&body=${body}`;
    window.location.href = mailto;
    setStatus("Opening your email app… Replace this with EmailJS when you add your keys.");
    form.reset();
  }

  return (
    <section id="contact" className="section-wrap py-20 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
        className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]"
      >
        <div>
          <p className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
            <span className="h-px w-8 bg-cyan-300" />
            Get in touch
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.9rem,4vw,2.7rem)] font-bold text-white">
            Let&apos;s Connect
          </h2>
          <p className="mt-4 max-w-md text-[1.05rem] leading-relaxed text-slate-300">
            I&apos;m open to full-time AI Engineer opportunities and exciting projects involving
            Generative AI, Machine Learning, and software development.
          </p>

          <div className="mt-8 space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 text-[1.02rem] text-slate-200 no-underline"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-400/10 text-cyan-300">
                <Mail size={18} />
              </span>
              {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-[1.02rem] text-slate-200 no-underline"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-400/10 text-cyan-300">
                <Linkedin size={18} />
              </span>
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-[1.02rem] text-slate-200 no-underline"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-400/10 text-cyan-300">
                <Github size={18} />
              </span>
              GitHub
            </a>
            <p className="flex items-center gap-3 text-[1.02rem] text-slate-200">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-400/10 text-cyan-300">
                <MapPin size={18} />
              </span>
              {profile.location}
            </p>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="glass rounded-2xl p-6 sm:p-8"
        >
          <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
            Send a Message
          </h3>
          <div className="mt-5 grid gap-4">
            <label className="grid gap-1.5 text-sm text-slate-300">
              Your Name
              <input
                name="name"
                required
                className="rounded-xl border border-white/15 bg-[#0b1024] px-4 py-3 text-base text-white outline-none focus:border-cyan-300/50"
                placeholder="Your name"
              />
            </label>
            <label className="grid gap-1.5 text-sm text-slate-300">
              Email Address
              <input
                type="email"
                name="email"
                required
                className="rounded-xl border border-white/15 bg-[#0b1024] px-4 py-3 text-base text-white outline-none focus:border-cyan-300/50"
                placeholder="you@email.com"
              />
            </label>
            <label className="grid gap-1.5 text-sm text-slate-300">
              Subject
              <input
                name="subject"
                required
                className="rounded-xl border border-white/15 bg-[#0b1024] px-4 py-3 text-base text-white outline-none focus:border-cyan-300/50"
                placeholder="Opportunity / project"
              />
            </label>
            <label className="grid gap-1.5 text-sm text-slate-300">
              Message
              <textarea
                name="message"
                required
                rows={5}
                className="resize-y rounded-xl border border-white/15 bg-[#0b1024] px-4 py-3 text-base text-white outline-none focus:border-cyan-300/50"
                placeholder="Write your message..."
              />
            </label>
          </div>
          <button
            type="submit"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-cyan-400 px-5 py-3 text-base font-semibold text-slate-950"
          >
            <Send size={18} />
            Send Message
          </button>
          {status && <p className="mt-3 text-sm text-slate-400">{status}</p>}
        </form>
      </motion.div>
    </section>
  );
}
