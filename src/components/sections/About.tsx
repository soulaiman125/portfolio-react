import { motion } from "framer-motion";
import { profile, timeline } from "../../data/content";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { Icon } from "../../lib/icons";

const highlights = [
  "Full-stack with React, Spring Boot & PostgreSQL",
  "Shipped a production HVAC site & an e-commerce store",
  "Built a full risk-management platform for my PFE",
  "Clean architecture, REST APIs & responsive UI",
];

export function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="container-px">
        <SectionHeading
          eyebrow="About Me"
          title="The engineer behind the work"
          description="A developer who turns business ideas into robust, usable products — and keeps improving the craft behind them."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {/* Story */}
          <Reveal className="flex flex-col gap-6">
            <div className="card-border glass rounded-xl2 p-7">
              <p className="text-lg leading-relaxed text-fg">
                I'm a Junior Full Stack Developer who turns ideas into reliable
                web products. I build modern interfaces with React and Angular,
                and robust services and REST APIs with Spring Boot, Node.js,
                Express, and Python — backed by PostgreSQL, MySQL, and MongoDB.
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                I've shipped real projects: a production HVAC corporate site, a
                luxury fashion storefront, and a full industrial risk-management
                platform with secure authentication and a live dashboard. I value
                clean architecture, maintainable code, and shipping things that
                work end to end.
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-fg">
                    <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-brand-500/20 text-violet-ink">
                      <Icon name="check" className="h-3 w-3" />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>

              <a
                href={profile.cvPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-violet-ink transition-colors hover:text-strong"
              >
                <Icon name="download" className="h-4 w-4" />
                Download résumé / internship report
              </a>
            </div>
          </Reveal>

          {/* Timeline */}
          <div className="relative">
            <Reveal>
              <h3 className="mb-7 flex items-center gap-2 font-display text-lg font-semibold text-strong">
                <Icon name="spark" className="h-5 w-5 text-cyan-ink" />
                Academic & Career Journey
              </h3>
            </Reveal>

            <div className="relative pl-8">
              {/* line */}
              <motion.span
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: "easeOut" }}
                style={{ originY: 0 }}
                className="absolute left-[7px] top-1 h-full w-px bg-gradient-to-b from-brand-500 via-accent-500 to-transparent"
              />

              <ol className="flex flex-col gap-7">
                {timeline.map((item, i) => (
                  <motion.li
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="relative"
                  >
                    <span className="absolute -left-8 top-1.5 grid h-4 w-4 place-items-center rounded-full border-2 border-brand-400 bg-ink-950">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
                    </span>
                    <div className="group rounded-2xl glass glass-hover p-5">
                      <h4 className="font-display text-base font-semibold text-strong">
                        {item.title}
                      </h4>
                      {item.org && (
                        <p className="mt-0.5 text-sm font-medium text-violet-ink">
                          {item.org}
                        </p>
                      )}
                      {item.note && (
                        <p className="mt-1.5 text-sm leading-relaxed text-muted">
                          {item.note}
                        </p>
                      )}
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
