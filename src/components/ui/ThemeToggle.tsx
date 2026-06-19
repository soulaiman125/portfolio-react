import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "../../hooks/useTheme";
import { Icon } from "../../lib/icons";

/** Animated sun/moon theme switch — persists choice & flips <html> class. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      role="switch"
      aria-checked={!isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className={`group relative grid h-10 w-10 place-items-center overflow-hidden rounded-xl glass glass-hover text-fg ${className}`}
    >
      {/* soft accent wash on hover */}
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-500/20 to-accent-500/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 14, opacity: 0, rotate: -45 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -14, opacity: 0, rotate: 45 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="relative grid place-items-center"
        >
          <Icon
            name={isDark ? "moon" : "sun"}
            className={`h-5 w-5 ${isDark ? "text-brand-300" : "text-amber-500"}`}
          />
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
