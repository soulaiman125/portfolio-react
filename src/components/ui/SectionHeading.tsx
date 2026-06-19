import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <Reveal
      className={`flex flex-col gap-4 ${
        align === "center" ? "items-center text-center mx-auto" : "items-start text-left"
      } max-w-2xl ${align === "center" ? "" : "mr-auto"}`}
    >
      <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-violet-ink">
        <span className="h-1.5 w-1.5 rounded-full bg-accent-400 shadow-[0_0_8px_2px] shadow-accent-400/60" />
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
        <span className="text-gradient">{title}</span>
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}
