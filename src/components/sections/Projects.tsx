import { motion } from "framer-motion";
import { projects, type Project, type ProjectStatus } from "../../data/content";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { Icon, type IconName } from "../../lib/icons";

const statusStyles: Record<ProjectStatus, string> = {
  "Production Ready":
    "bg-emerald-400/15 text-emerald-300 border-emerald-400/30 light:bg-emerald-500/10 light:text-emerald-700 light:border-emerald-500/25",
  Live: "bg-sky-400/15 text-sky-300 border-sky-400/30 light:bg-sky-500/10 light:text-sky-700 light:border-sky-500/25",
  Completed:
    "bg-teal-400/15 text-teal-300 border-teal-400/30 light:bg-teal-500/10 light:text-teal-700 light:border-teal-500/25",
  "Academic Project":
    "bg-amber-400/15 text-amber-300 border-amber-400/30 light:bg-amber-500/15 light:text-amber-700 light:border-amber-500/30",
  "In Progress":
    "bg-violet-400/15 text-violet-300 border-violet-400/30 light:bg-violet-500/10 light:text-violet-700 light:border-violet-500/25",
};

function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

/* Browser-style preview frame. Renders a screenshot when `image` is set,
   otherwise a designed placeholder that signals "screenshot coming soon". */
function Preview({ project, tall = false }: { project: Project; tall?: boolean }) {
  const host = `${project.title.toLowerCase().replace(/[^a-z]/g, "")}.app`;
  return (
    <div className="relative overflow-hidden rounded-2xl glass">
      <div className="flex items-center gap-2 border-b border-line bg-surface px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        <span className="ml-3 hidden truncate rounded-md bg-surface px-3 py-1 text-[11px] text-faint sm:block">
          {host}
        </span>
      </div>
      {/* App-screenshot panel — kept deep in both themes for a premium mockup feel. */}
      <div
        className={`relative overflow-hidden ${
          tall ? "min-h-56 lg:h-[calc(100%-2.75rem)]" : "min-h-44"
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-950" />
        <div className={`absolute inset-0 bg-gradient-to-br ${project.accent}`} />
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            className="relative h-full w-full object-cover"
          />
        ) : (
          <>
            <div
              className="absolute inset-0 opacity-60"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.06) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.06) 1px,transparent 1px)",
                backgroundSize: "56px 56px",
              }}
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.16),transparent_55%)]" />
            <div className="relative grid h-full min-h-44 place-items-center p-8 text-center">
              <div>
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-white/10 text-white/90 backdrop-blur transition-transform duration-500 group-hover:scale-110">
                  <Icon name={project.icon as IconName} className="h-8 w-8" />
                </span>
                <p className="mt-4 font-display text-sm font-semibold uppercase tracking-[0.25em] text-white/80">
                  {project.title}
                </p>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] text-white/50">
                  <Icon name="image" className="h-3.5 w-3.5" /> Screenshot coming soon
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Tag({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-medium text-muted transition-colors group-hover:border-brand-400/30 group-hover:text-fg">
      {label}
    </span>
  );
}

function MetricsRow({ project }: { project: Project }) {
  if (!project.metrics?.length) return null;
  return (
    <div className="mt-6 flex divide-x divide-line overflow-hidden rounded-xl border border-line bg-surface">
      {project.metrics.map((m) => (
        <div key={m.label} className="flex-1 px-2 py-3 text-center">
          <p className="font-display text-sm font-bold text-strong">{m.value}</p>
          <p className="mt-0.5 text-[10px] uppercase tracking-wide text-faint">
            {m.label}
          </p>
        </div>
      ))}
    </div>
  );
}

function Actions({ project }: { project: Project }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      {project.demo ? (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-accent-500 px-4 py-2 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
        >
          <Icon name="external" className="h-4 w-4" /> Live Demo
        </a>
      ) : (
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-faint">
          <Icon name="external" className="h-4 w-4" /> Demo on request
        </span>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full glass glass-hover px-4 py-2 text-sm font-semibold text-fg"
        >
          <Icon name="github" className="h-4 w-4" /> View Code
        </a>
      )}
    </div>
  );
}

function FeatureList({ features }: { features: string[] }) {
  return (
    <ul className="mt-5 grid gap-2 sm:grid-cols-2">
      {features.map((f) => (
        <li key={f} className="flex items-start gap-2 text-sm text-fg">
          <span className="mt-0.5 grid h-4 w-4 flex-none place-items-center rounded-full bg-accent-500/20 text-cyan-ink light:bg-accent-500/12">
            <Icon name="check" className="h-2.5 w-2.5" />
          </span>
          {f}
        </li>
      ))}
    </ul>
  );
}

function FeaturedCard({ project }: { project: Project }) {
  return (
    <Reveal>
      <div className="relative">
        {/* ambient spotlight halo behind the featured card */}
        <div
          aria-hidden="true"
          className="absolute -inset-x-6 -top-8 -bottom-8 -z-10 rounded-[2.5rem] bg-gradient-to-r from-brand-500/20 via-accent-500/10 to-fuchsia-500/15 opacity-70 blur-3xl light:from-brand-500/12 light:via-accent-500/8 light:to-fuchsia-500/10"
        />
        <motion.article
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="card-border group overflow-hidden rounded-xl2 glass glass-hover"
        >
        <div className="grid lg:grid-cols-2">
          {/* Preview */}
          <div className="p-5 sm:p-7 lg:pr-3">
            <Preview project={project} tall />
          </div>

          {/* Content */}
          <div className="flex flex-col p-7 sm:p-9 lg:pl-4">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-500 to-accent-500 px-3 py-1 text-xs font-bold text-white shadow-glow">
                <Icon name="star" className="h-3.5 w-3.5" /> Featured Project
              </span>
              <StatusBadge status={project.status} />
              {project.year && (
                <span className="text-xs font-medium text-faint">{project.year}</span>
              )}
            </div>

            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-ink">
              {project.category}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-strong sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-3 leading-relaxed text-muted">{project.description}</p>

            <FeatureList features={project.features} />
            <MetricsRow project={project} />

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <Tag key={t} label={t} />
              ))}
            </div>

            <Actions project={project} />
          </div>
        </div>
        </motion.article>
      </div>
    </Reveal>
  );
}

function ProjectCard({ project, delay }: { project: Project; delay: number }) {
  return (
    <Reveal delay={delay}>
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="card-border group flex h-full flex-col overflow-hidden rounded-xl2 glass glass-hover p-5 sm:p-6"
      >
        <Preview project={project} />

        <div className="flex flex-1 flex-col pt-6">
          <div className="mb-2 flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-ink">
                {project.category}
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-strong">
                {project.title}
              </h3>
            </div>
            <StatusBadge status={project.status} />
          </div>

          <p className="text-sm leading-relaxed text-muted">{project.description}</p>

          <FeatureList features={project.features} />
          <MetricsRow project={project} />

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <Tag key={t} label={t} />
            ))}
          </div>

          <div className="mt-auto">
            <Actions project={project} />
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-pad relative">
      <div className="container-px">
        <SectionHeading
          eyebrow="Selected Work"
          title="Real projects, shipped"
          description="Production websites and a full-stack platform — built end to end, from architecture and APIs to the interface clients actually use."
        />

        {/* Featured */}
        <div className="mt-16 flex flex-col gap-7">
          {featured.map((project) => (
            <FeaturedCard key={project.title} project={project} />
          ))}
        </div>

        {/* Rest */}
        {rest.length > 0 && (
          <div className="mt-7 grid gap-7 md:grid-cols-2">
            {rest.map((project, i) => (
              <ProjectCard key={project.title} project={project} delay={i * 0.1} />
            ))}
          </div>
        )}

        {/* CTA */}
        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col items-center gap-4 rounded-xl2 glass card-border p-8 text-center sm:flex-row sm:justify-between sm:text-left">
            <div>
              <h3 className="font-display text-lg font-bold text-strong">
                More projects & experiments
              </h3>
              <p className="mt-1 text-sm text-muted">
                Source code, work-in-progress, and smaller builds live on my GitHub.
              </p>
            </div>
            <a
              href="https://github.com/soulaiman125"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-none items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-accent-500 px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              <Icon name="github" className="h-4 w-4" /> Browse GitHub
              <Icon name="arrow-right" className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
