import { motion } from "framer-motion";
import { socials } from "../../data/content";
import { Icon, type IconName } from "../../lib/icons";

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {socials.map((s, i) => (
        <motion.a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${s.label}`}
          title={s.label}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 * i }}
          whileHover={{ y: -4 }}
          className="group grid h-11 w-11 place-items-center rounded-xl glass glass-hover text-muted hover:text-strong"
        >
          <Icon name={s.icon as IconName} className="h-5 w-5" />
        </motion.a>
      ))}
    </div>
  );
}
