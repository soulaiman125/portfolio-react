import { motion } from "framer-motion";
import { languages, type Language } from "../../data/content";
import { SectionHeading } from "../ui/SectionHeading";
import { staggerContainer, staggerItem } from "../ui/Reveal";

function Ring({ value }: { value: number }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90">
      <circle cx="32" cy="32" r={r} fill="none" stroke="var(--color-line)" strokeWidth="5" />
      <motion.circle
        cx="32"
        cy="32"
        r={r}
        fill="none"
        stroke="url(#lang-grad)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray={c}
        initial={{ strokeDashoffset: c }}
        whileInView={{ strokeDashoffset: c - (value / 100) * c }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />
      <defs>
        <linearGradient id="lang-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function LangCard({ lang }: { lang: Language }) {
  return (
    <motion.article
      variants={staggerItem}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="card-border flex items-center gap-4 rounded-xl2 glass glass-hover p-5"
    >
      <div className="relative grid place-items-center">
        <Ring value={lang.value} />
        <span className="absolute text-2xl">{lang.flag}</span>
      </div>
      <div>
        <h3 className="font-display text-base font-semibold text-strong">{lang.name}</h3>
        <p className="text-sm text-muted">{lang.level}</p>
      </div>
      <span className="ml-auto font-display text-lg font-bold text-gradient-brand">
        {lang.value}%
      </span>
    </motion.article>
  );
}

export function Languages() {
  return (
    <section id="languages" className="section-pad relative">
      <div className="container-px">
        <SectionHeading
          eyebrow="Languages"
          title="Communicating across cultures"
          description="Comfortable working with international teams and clients across five languages."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {languages.map((lang) => (
            <LangCard key={lang.name} lang={lang} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
