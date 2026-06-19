import { profile, navLinks } from "../../data/content";
import { SocialLinks } from "../ui/SocialLinks";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-line py-12">
      <div className="container-px flex flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between md:gap-4 w-full">
          <a href="#hero" className="font-display text-lg font-semibold text-gradient-brand">
            {profile.name}
          </a>
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className="text-sm text-muted transition-colors hover:text-strong"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <SocialLinks />
        </div>
        <p className="text-center text-sm text-faint">
          © {year} {profile.name}. Designed & built with React, TypeScript & Framer Motion.
        </p>
      </div>
    </footer>
  );
}
