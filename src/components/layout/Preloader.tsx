import { motion } from "framer-motion";
import { profile } from "../../data/content";

/** Premium intro overlay — initials reveal, then curtain lift. */
export function Preloader() {
  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center bg-ink-950"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.6, delay: 1.5, ease: "easeInOut" }}
      style={{ pointerEvents: "none" }}
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: [0.85, 1, 1], opacity: [0, 1, 1] }}
        transition={{ duration: 1.4, times: [0, 0.4, 1] }}
        className="flex flex-col items-center gap-5"
      >
        <div className="relative grid h-20 w-20 place-items-center rounded-2xl glass">
          <span className="font-display text-2xl font-bold text-gradient-brand">
            {initials}
          </span>
          <motion.span
            className="absolute inset-0 rounded-2xl border border-brand-400/60"
            animate={{ scale: [1, 1.25], opacity: [0.7, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeOut" }}
          />
        </div>
        <div className="h-0.5 w-40 overflow-hidden rounded-full bg-surface-2">
          <motion.span
            className="block h-full bg-gradient-to-r from-brand-500 to-accent-500"
            initial={{ x: "-100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: 1.3, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
