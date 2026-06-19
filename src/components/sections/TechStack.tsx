import { motion } from "framer-motion";
import { techStack, type TechGroup, type TechItem } from "../../data/content";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { Icon, type IconName } from "../../lib/icons";

/* Per-category accents — gives the section clear visual categories. */
const grads: Record<TechGroup["grad"], { from: string; to: string; tint: string }> = {
  frontend: { from: "#a78bfa", to: "#6366f1", tint: "from-violet-500/25 to-indigo-500/10 text-violet-300 light:from-violet-500/15 light:to-indigo-500/8 light:text-violet-700" },
  backend: { from: "#38bdf8", to: "#06b6d4", tint: "from-sky-500/25 to-cyan-500/10 text-sky-300 light:from-sky-500/15 light:to-cyan-500/8 light:text-sky-700" },
  database: { from: "#34d399", to: "#14b8a6", tint: "from-emerald-500/25 to-teal-500/10 text-emerald-300 light:from-emerald-500/15 light:to-teal-500/8 light:text-emerald-700" },
  tools: { from: "#fbbf24", to: "#fb923c", tint: "from-amber-500/25 to-orange-500/10 text-amber-300 light:from-amber-500/20 light:to-orange-500/10 light:text-amber-700" },
};

function tier(level: number): string {
  if (level >= 85) return "Advanced";
  if (level >= 75) return "Proficient";
  return "Familiar";
}

const SIZE = 72;
const STROKE = 6;
const R = (SIZE - STROKE) / 2;
const C = 2 * Math.PI * R;

function Ring({ item, grad, delay }: { item: TechItem; grad: TechGroup["grad"]; delay: number }) {
  const offset = C - (C * item.level) / 100;
  return (
    <div className="group/ring flex flex-col items-center gap-2.5 rounded-2xl glass glass-hover p-4">
      <div className="relative" style={{ height: SIZE, width: SIZE }}>
        <svg
          width={SIZE}
          height={SIZE}
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="-rotate-90"
        >
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={R}
            fill="none"
            stroke="var(--color-line)"
            strokeWidth={STROKE}
          />
          <motion.circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={R}
            fill="none"
            stroke={`url(#grad-${grad})`}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={C}
            initial={{ strokeDashoffset: C }}
            whileInView={{ strokeDashoffset: offset }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <span className="absolute inset-0 grid place-items-center font-display text-sm font-bold text-strong">
          {item.level}%
        </span>
      </div>
      <div className="text-center">
        <p className="font-display text-sm font-semibold text-strong">{item.name}</p>
        <p className="text-[10px] uppercase tracking-wide text-faint">{tier(item.level)}</p>
      </div>
    </div>
  );
}

function CategoryPanel({ group }: { group: TechGroup }) {
  const g = grads[group.grad];
  return (
    <Reveal>
      <article className="card-border h-full rounded-xl2 glass glass-hover p-6 sm:p-7">
        <div className="mb-5 flex items-center gap-3">
          <span
            className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${g.tint}`}
          >
            <Icon name={group.icon as IconName} className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-display text-lg font-semibold text-strong">{group.group}</h3>
            <p className="text-xs text-muted">{group.blurb}</p>
          </div>
          <span className="ml-auto rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-semibold text-faint">
            {group.items.length}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {group.items.map((item, i) => (
            <Ring key={item.name} item={item} grad={group.grad} delay={i * 0.08} />
          ))}
        </div>
      </article>
    </Reveal>
  );
}

export function TechStack() {
  return (
    <section id="tech-stack" className="section-pad relative">
      {/* Gradient defs shared by every ring in the section. */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          {Object.entries(grads).map(([key, g]) => (
            <linearGradient key={key} id={`grad-${key}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={g.from} />
              <stop offset="100%" stopColor={g.to} />
            </linearGradient>
          ))}
        </defs>
      </svg>

      <div className="container-px">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Technologies I build with"
          description="A full-stack toolkit across frontend, backend, databases, and DevOps — with the level of comfort I have in each."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {techStack.map((group) => (
            <CategoryPanel key={group.group} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}
