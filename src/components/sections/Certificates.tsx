import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { certificates, type Certificate } from "../../data/content";
import { SectionHeading } from "../ui/SectionHeading";
import { staggerContainer, staggerItem } from "../ui/Reveal";
import { Icon } from "../../lib/icons";

export function Certificates() {
  const [active, setActive] = useState<Certificate | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <section id="certificates" className="section-pad relative">
      <div className="container-px">
        <SectionHeading
          eyebrow="Certifications"
          title="Verified & always learning"
          description="Programs and certificates that back up the skills — click any card to preview."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {certificates.map((cert) => (
            <motion.button
              key={cert.title}
              type="button"
              variants={staggerItem}
              onClick={() => setActive(cert)}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              aria-label={`Preview ${cert.title} certificate`}
              className="card-border group relative overflow-hidden rounded-xl2 glass glass-hover text-left"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent" />
                <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full glass text-strong opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Icon name="external" className="h-4 w-4" />
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 p-5">
                <div>
                  <h3 className="font-display text-base font-semibold text-strong">
                    {cert.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-muted">{cert.issuer}</p>
                </div>
                <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-brand-500/20 text-violet-ink light:bg-brand-500/12">
                  <Icon name="check" className="h-4 w-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Preview modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[90] grid place-items-center p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${active.title} certificate preview`}
          >
            <div
              className="absolute inset-0 bg-ink-950/80 backdrop-blur-md"
              onClick={() => setActive(null)}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              className="card-border relative z-10 max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-xl2 glass"
            >
              <div className="flex items-center justify-between gap-4 border-b border-line p-4 pl-6">
                <div>
                  <h3 className="font-display text-base font-semibold text-strong">
                    {active.title}
                  </h3>
                  <p className="text-xs text-muted">{active.issuer}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  aria-label="Close preview"
                  className="grid h-10 w-10 flex-none place-items-center rounded-full glass glass-hover text-fg"
                >
                  <Icon name="close" className="h-5 w-5" />
                </button>
              </div>
              <div className="max-h-[72vh] overflow-auto p-4">
                <img
                  src={active.image}
                  alt={`${active.title} certificate`}
                  className="mx-auto w-full rounded-xl"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
