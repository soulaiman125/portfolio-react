import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useMagnetic } from "../../hooks/useMagnetic";
import { Icon, type IconName } from "../../lib/icons";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  icon?: IconName;
  iconRight?: IconName;
  external?: boolean;
  className?: string;
  type?: "button" | "submit";
  ariaLabel?: string;
};

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-300 will-change-transform";

const variants = {
  primary:
    "text-white shadow-[0_18px_40px_-14px_rgba(124,58,237,0.7)] bg-gradient-to-r from-brand-500 to-accent-500",
  ghost: "glass glass-hover text-fg",
};

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  icon,
  iconRight,
  external,
  className = "",
  type = "button",
  ariaLabel,
}: Props) {
  const { ref, springX, springY, onMove, onLeave } = useMagnetic(0.3);

  const content = (
    <>
      {variant === "primary" && (
        <span className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-brand-500 to-accent-500 opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-70" />
      )}
      {icon && <Icon name={icon} className="h-4 w-4" />}
      <span>{children}</span>
      {iconRight && (
        <Icon
          name={iconRight}
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  );

  const motionProps = {
    style: { x: springX, y: springY },
    onMouseMove: onMove,
    onMouseLeave: onLeave,
    whileTap: { scale: 0.96 },
    className: `${base} ${variants[variant]} ${className}`,
  };

  if (href) {
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        aria-label={ariaLabel}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        {...motionProps}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}
