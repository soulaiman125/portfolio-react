import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile, socials } from "../../data/content";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { MagneticButton } from "../ui/MagneticButton";
import { Icon, type IconName } from "../../lib/icons";

type Errors = { name?: string; email?: string; message?: string };

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const methods = [
  {
    icon: "mail" as IconName,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: "whatsapp" as IconName,
    label: "WhatsApp",
    value: profile.phoneDisplay,
    href: profile.whatsapp,
  },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const validate = (): boolean => {
    const e: Errors = {};
    if (form.name.trim().length < 2) e.name = "Please enter your name.";
    if (!emailRe.test(form.email.trim())) e.email = "Enter a valid email address.";
    if (form.message.trim().length < 12)
      e.message = "Message should be at least 12 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 6000);
  };

  const field =
    "w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-fg outline-none transition-colors placeholder:text-faint focus:border-brand-400/70 focus:bg-surface-2";

  return (
    <section id="contact" className="section-pad relative">
      <div className="container-px">
        <SectionHeading
          eyebrow="Get in touch"
          title="Let's build something great"
          description="Have a role, a project, or an idea? I usually reply within 24–48 hours."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left: methods + socials */}
          <Reveal className="flex flex-col gap-5">
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="card-border group flex items-center gap-4 rounded-xl2 border border-emerald-400/20 bg-gradient-to-r from-emerald-500/15 to-emerald-400/5 p-5 glass-hover light:from-emerald-500/10 light:to-emerald-400/5"
            >
              <span className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-emerald-500/20 text-emerald-300 light:bg-emerald-500/12 light:text-emerald-700">
                <Icon name="whatsapp" className="h-6 w-6" />
              </span>
              <div>
                <p className="font-display text-base font-semibold text-strong">
                  Chat on WhatsApp
                </p>
                <p className="text-sm text-muted">Fastest way to reach me</p>
              </div>
              <Icon
                name="arrow-right"
                className="ml-auto h-5 w-5 text-emerald-300 transition-transform group-hover:translate-x-1 light:text-emerald-600"
              />
            </a>

            {methods.map((m) => (
              <a
                key={m.label}
                href={m.href}
                {...(m.label === "WhatsApp"
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="card-border group flex items-center gap-4 rounded-xl2 glass glass-hover p-5"
              >
                <span className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-brand-500/20 text-violet-ink light:bg-brand-500/12">
                  <Icon name={m.icon} className="h-6 w-6" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wide text-faint">
                    {m.label}
                  </p>
                  <p className="truncate font-medium text-fg">{m.value}</p>
                </div>
              </a>
            ))}

            <div className="rounded-xl2 glass p-5">
              <p className="mb-3 text-sm font-semibold text-strong">Find me online</p>
              <div className="flex flex-wrap gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid h-11 w-11 place-items-center rounded-xl glass glass-hover text-muted hover:text-strong"
                  >
                    <Icon name={s.icon as IconName} className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right: form */}
          <Reveal delay={0.1}>
            <form
              onSubmit={onSubmit}
              noValidate
              className="card-border flex flex-col gap-4 rounded-xl2 glass p-6 sm:p-8"
            >
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-fg">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className={field}
                  aria-invalid={!!errors.name}
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-fg">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className={field}
                  aria-invalid={!!errors.email}
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-fg">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project or role…"
                  className={`${field} resize-none`}
                  aria-invalid={!!errors.message}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-4">
                <MagneticButton type="submit" variant="primary" iconRight="arrow-right">
                  Send Message
                </MagneticButton>
                <AnimatePresence>
                  {sent && (
                    <motion.p
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-sm font-medium text-emerald-300 light:text-emerald-600"
                    >
                      <Icon name="check" className="h-4 w-4" />
                      Opening your email app…
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
