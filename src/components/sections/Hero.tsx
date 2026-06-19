import { motion } from "framer-motion";
import { metrics, profile, coreStack } from "../../data/content";
import { useCountUp } from "../../hooks/useCountUp";
import { MagneticButton } from "../ui/MagneticButton";
import { SocialLinks } from "../ui/SocialLinks";
import { Icon } from "../../lib/icons";

function Metric({
  value,
  suffix,
  label,
  delay,
}: {
  value: number;
  suffix: string;
  label: string;
  delay: number;
}) {
  const { ref, value: count } = useCountUp(value);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      className="rounded-2xl glass px-4 py-4 text-center"
    >
      <p className="font-display text-2xl font-bold text-strong sm:text-3xl">
        <span ref={ref}>{count}</span>
        {suffix}
      </p>
      <p className="mt-1 text-xs font-medium uppercase tracking-wide text-muted">
        {label}
      </p>
    </motion.div>
  );
}

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center pt-28 pb-12"
    >
      <div className="container-px grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left: copy */}
        <div className="flex flex-col items-start gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.6 }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-fg">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              Available for work
            </span>
            <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-muted">
              <Icon name="map-pin" className="h-3.5 w-3.5 text-violet-ink" />
              {profile.location}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.6 }}
            className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-violet-ink"
          >
            {profile.role}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7, duration: 0.7 }}
            className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
          >
            <span className="text-fg">Building reliable products with </span>
            <span className="text-gradient">clean code</span>
            <span className="text-fg"> & thoughtful UI.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.6 }}
            className="max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.9, duration: 0.6 }}
            className="flex flex-wrap items-center gap-3"
          >
            <MagneticButton href="#projects" variant="primary" iconRight="arrow-right">
              View My Work
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost" icon="mail">
              Let's Talk
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 0.6 }}
            className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:gap-6"
          >
            <SocialLinks />
            <p className="text-sm text-faint">
              Junior Full Stack Developer — open to internships, freelance & junior roles.
            </p>
          </motion.div>

          {/* Tech strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.1, duration: 0.6 }}
            className="w-full"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-faint">
              Core stack
            </p>
            <ul className="flex flex-wrap gap-2">
              {coreStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-fg transition-colors hover:border-brand-400/50 hover:text-strong"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Right: profile card + floating accents */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm"
        >
          {/* floating chips */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-6 top-10 z-20 hidden rounded-2xl glass px-4 py-3 sm:block"
          >
            <p className="text-xs text-muted">Currently</p>
            <p className="font-display text-sm font-semibold text-strong">
              Full Stack Dev
            </p>
          </motion.div>
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-4 bottom-24 z-20 hidden items-center gap-2 rounded-2xl glass px-4 py-3 sm:flex"
          >
            <Icon name="code" className="h-5 w-5 text-cyan-ink" />
            <span className="font-display text-sm font-semibold text-strong">
              React · Java
            </span>
          </motion.div>

          <div className="card-border relative overflow-hidden rounded-[1.75rem] glass p-2">
            <div className="relative overflow-hidden rounded-[1.4rem]">
              <img
                src={profile.image}
                alt={`Portrait of ${profile.name}`}
                width={720}
                height={900}
                loading="eager"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent p-5 pt-16">
                <p className="font-display text-lg font-bold text-strong">
                  {profile.name}
                </p>
                <p className="text-sm text-muted">{profile.role}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Metrics bar */}
      <div className="container-px mt-14 lg:mt-20">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {metrics.map((m, i) => (
            <Metric key={m.label} {...m} delay={2.1 + i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
