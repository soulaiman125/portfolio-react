# Soulaiman El Boti — Portfolio v2

A premium, production-ready developer portfolio built with **React + TypeScript + Tailwind CSS v4 + Framer Motion**.

Premium dark theme, glassmorphism, aurora background, magnetic buttons, scroll-reveal orchestration, animated metrics, interactive skill cards, certificate lightbox, and a validated contact flow.

## Tech Stack

- **React 18** + **TypeScript** (strict)
- **Vite 6** build tooling
- **Tailwind CSS v4** (`@tailwindcss/vite`, design tokens via `@theme`)
- **Framer Motion** for all animation
- Zero UI dependencies beyond the above (icons are hand-rolled inline SVG)

## Getting Started

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check + production build → dist/
npm run preview   # preview the production build
```

## Project Structure

```text
src/
├── App.tsx                  # page composition
├── main.tsx                 # entry
├── index.css                # design system: tokens, glass, gradients, base
├── data/content.ts          # ⭐ SINGLE SOURCE OF TRUTH — edit content here
├── lib/icons.tsx            # inline SVG icon set
├── hooks/
│   ├── useScrollSpy.ts       # active-section nav highlighting
│   ├── useCountUp.ts         # animated metric counters
│   └── useMagnetic.ts        # magnetic-button cursor pull
└── components/
    ├── ui/                   # Reveal, SectionHeading, MagneticButton, SocialLinks
    ├── layout/               # Preloader, Background, Navbar, Footer, BackToTop
    └── sections/             # Hero, About, Skills, Certificates, Projects, Languages, Contact
```

## Editing Content

Everything (profile, metrics, skills, timeline, certificates, projects, languages,
socials, nav) lives in **`src/data/content.ts`**. Update that one file — no component
changes required. Add a project by appending to the `projects` array; set
`featured: true` to promote it to the large two-column layout, and add `demo` /
`github` URLs to surface the action buttons.

Images live in `public/` (`profile.jpg`, `certificates/`, `docs/`).

## Contact Form

The form ships with full client-side validation and submits via a prefilled
`mailto:` link, so it works with **zero configuration**. To send mail silently in
the background instead, wire EmailJS inside `Contact.tsx`'s `onSubmit` (install
`@emailjs/browser` and call `emailjs.send` with your service/template/public keys).

## Performance & Quality

- Single optimized bundle, code lazy where it matters, ~100 KB gzip JS.
- `prefers-reduced-motion` respected globally (animations + smooth scroll).
- Semantic landmarks, skip-link, focus-visible rings, ARIA on interactive controls,
  keyboard-closable modal/menu.
- SEO: descriptive meta, Open Graph, Twitter cards, JSON-LD `Person` schema,
  canonical URL (update the domain in `index.html`).

## Deployment

Static output in `dist/`. Deploy to Vercel / Netlify / GitHub Pages:

- **Build command:** `npm run build`
- **Output directory:** `dist`
```
