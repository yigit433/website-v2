import { motion } from "framer-motion";
import NavItem from "./NavItem";
import LocaleSwitcher from "./LocaleSwitcher";
import ThemeToggle from "./ThemeToggle";
import SkinPicker from "@/components/Theme/SkinPicker";

type Props = {
  routes: { name: string; to: string }[];
  currentPath: string;
  closeMenu: () => void;
  router: { push: (href: string) => void };
};

const MobileMenu = ({ routes, currentPath, closeMenu, router }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: -8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
    className="mt-2 rounded-2xl overflow-hidden border border-[color:var(--card-border)] backdrop-blur-xl shadow-[var(--shadow-lg)]"
    style={{
      backgroundColor: "color-mix(in srgb, var(--background) 85%, transparent)",
    }}
  >
    <nav className="flex flex-col px-4 py-4 gap-1">
      {routes.map((route, i) => (
        <NavItem
          key={i}
          route={route}
          isActive={currentPath === route.to}
          onClick={() => {
            closeMenu();
            router.push(route.to);
          }}
          isMobile
        />
      ))}
      <div className="mt-3 pt-3 flex items-center justify-between gap-3 border-t border-[color:var(--card-border)]">
        <LocaleSwitcher mobile />
        <ThemeToggle />
      </div>
      <div className="mt-3 pt-3 border-t border-[color:var(--card-border)]">
        <SkinPicker mobile />
      </div>
    </nav>
  </motion.div>
);

export default MobileMenu;
