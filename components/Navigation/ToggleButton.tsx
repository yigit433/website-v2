import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Props = {
  open: boolean;
  toggle: () => void;
};

const ToggleButton = ({ open, toggle }: Props) => (
  <motion.button
    onClick={toggle}
    whileTap={{ scale: 0.92 }}
    aria-label={open ? "Close menu" : "Open menu"}
    aria-expanded={open}
    className="min-[960px]:hidden w-9 h-9 flex items-center justify-center rounded-lg border border-[color:var(--card-border)] bg-[color:var(--card-bg)] text-[color:var(--foreground)] hover:border-[color:var(--accent-ring)] hover:bg-[color:var(--accent-soft)] transition-colors"
  >
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={open ? "close" : "menu"}
        initial={{ opacity: 0, rotate: -90 }}
        animate={{ opacity: 1, rotate: 0 }}
        exit={{ opacity: 0, rotate: 90 }}
        transition={{ duration: 0.2 }}
        className="flex items-center justify-center"
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </motion.span>
    </AnimatePresence>
  </motion.button>
);

export default ToggleButton;