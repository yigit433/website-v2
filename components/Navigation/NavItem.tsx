"use client";

import { motion } from "framer-motion";

type Props = {
  route: { name: string; to: string };
  isActive: boolean;
  onClick?: () => void;
  router?: { push: (href: string) => void };
  isMobile?: boolean;
};

const NavItem = ({ route, isActive, onClick, router, isMobile = false }: Props) => {
  const handleClick = () => {
    if (onClick) onClick();
    else router?.push(route.to);
  };

  return (
    <motion.button
      onClick={handleClick}
      whileTap={{ scale: 0.97 }}
      className={`
        relative rounded-lg font-medium transition-colors duration-200
        ${isMobile ? "w-full text-left px-4 py-3" : "px-4 py-2 text-sm whitespace-nowrap"}
        ${
          isActive
            ? "text-[color:var(--foreground)]"
            : "text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)]"
        }
      `}
      aria-current={isActive ? "page" : undefined}
    >
      {isActive && (
        <motion.span
          layoutId={isMobile ? "nav-active-mobile" : "nav-active"}
          className="absolute inset-0 rounded-lg bg-[color:var(--accent-soft)] border border-[color:var(--card-border)]"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
      <span className="relative z-10">{route.name}</span>
    </motion.button>
  );
};

export default NavItem;
