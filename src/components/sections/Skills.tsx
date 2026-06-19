import { motion } from "framer-motion";
import { capabilities } from "../../data/content";
import { SectionHeading } from "../ui/SectionHeading";
import { staggerContainer, staggerItem } from "../ui/Reveal";
import { Icon, type IconName } from "../../lib/icons";

export function Skills() {
  return (
    <section id="skills" className="section-pad relative">
      <div className="container-px">
        <SectionHeading
          eyebrow="What I Do"
          title="Full-stack, end to end"
          description="From database schema to deployed interface — here's what I can design, build, and ship across the stack."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {capabilities.map((c) => (
            <motion.div
              key={c.title}
              variants={staggerItem}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="card-border group flex flex-col gap-3 rounded-xl2 glass glass-hover p-6"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-500/30 to-accent-500/20 text-violet-ink transition-transform duration-300 group-hover:scale-110 light:from-brand-500/15 light:to-accent-500/10">
                <Icon name={c.icon as IconName} className="h-5 w-5" />
              </span>
              <h3 className="font-display text-base font-semibold text-strong">{c.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{c.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
