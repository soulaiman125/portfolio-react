import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { projects, type Project } from "../../data/content";
import { SectionHeading } from "../ui/SectionHeading";
import { Icon } from "../../lib/icons";

function Gallery({ title, slides }: { title: string; slides: NonNullable<Project["gallery"]> }) {
  const reduce = useReducedMotion();
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  const slide = slides[current];

  return (
    <>
      <button
        type="button"
        aria-label={`Preview ${title}`}
        aria-haspopup="dialog"
        className="inline-flex min-h-11 items-center gap-2 text-violet-ink after:absolute after:inset-0 focus-visible:outline-2"
        onClick={() => {
          setCurrent(0);
          dialog.current?.showModal();
        }}
      >
        View gallery <Icon name="image" className="size-4" />
      </button>
      <dialog
        ref={dialog}
        aria-label={title}
        className="m-auto w-[94vw] max-w-5xl rounded-2xl bg-slate-950 text-white backdrop:bg-black/75"
      >
        <div className="flex items-center justify-between gap-3 px-4 py-2">
          <span>{title}</span>
          <button className="min-h-11 px-2" onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <motion.img
          key={slide.image}
          initial={reduce ? false : { opacity: 0.6 }}
          animate={{ opacity: 1 }}
          src={slide.image}
          alt={slide.label}
          className="max-h-[65dvh] w-full object-contain"
        />
        <div className="flex items-center justify-between gap-2 p-2 text-center">
          <button className="min-h-11 px-2" onClick={() => setCurrent((current + slides.length - 1) % slides.length)}>Previous</button>
          <span aria-live="polite">{slide.label} · {current + 1}/{slides.length}</span>
          <button className="min-h-11 px-2" onClick={() => setCurrent((current + 1) % slides.length)}>Next</button>
        </div>
      </dialog>
    </>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reduce = useReducedMotion();
  const source = project.repo && `https://github.com/soulaiman125/${project.repo}`;
  const action = project.demo ? "Visit site" : source ? "View on GitHub" : "View screenshot";

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.08, ease: "easeOut" }}
      className="group relative flex min-w-0 flex-col overflow-hidden rounded-3xl glass glass-hover"
    >
      <div className="overflow-hidden border-b border-line">
        <img
          src={project.image}
          alt=""
          width={1280}
          height={800}
          loading="lazy"
          className="block h-auto w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035] motion-safe:group-focus-within:scale-[1.035]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <div className="flex items-center justify-between gap-2 text-xs font-semibold">
          <span className="uppercase tracking-[0.14em] text-violet-ink">{project.category}</span>
          {project.demo && (
            <span className="inline-flex items-center gap-2 text-muted">
              <span className="size-2 rounded-full bg-emerald-400" /> Live
            </span>
          )}
        </div>
        <h3 className="mt-2 font-display text-xl font-bold text-strong sm:text-2xl">
          {project.title}
        </h3>
        <p className="mb-5 mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-3 text-sm font-semibold">
          {project.gallery ? (
            <Gallery title={project.title} slides={project.gallery} />
          ) : (
            <a
              href={project.demo || source || project.image}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${action} — ${project.title}`}
              className="inline-flex min-h-11 items-center gap-2 text-violet-ink after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {action}
              <Icon name={source && !project.demo ? "github" : "external"} className="size-4 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5" />
            </a>
          )}
          {project.demo && source && (
            <a
              href={source}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub — ${project.title}`}
              className="relative z-10 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-muted hover:text-strong focus-visible:outline-2"
            >
              <Icon name="github" className="size-4" /> GitHub
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section-pad relative">
      <div className="container-px">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects"
          description="Explore live storefronts, business tools and a pixel-art game, or dive into the code on GitHub."
        />
        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
