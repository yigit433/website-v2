import { motion } from "framer-motion";
import NavItem from "./NavItem";
import LocaleSwitcher from "./LocaleSwitcher";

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
    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
    className="absolute top-full left-0 w-full backdrop-blur-xl border-t border-[color:var(--card-border)] shadow-[var(--shadow-lg)] z-40"
    style={{
      backgroundColor: "color-mix(in srgb, var(--background) 85%, transparent)",
    }}
  >
    <ul className="flex flex-col py-4 px-5 gap-1">
      {routes.map((route, i) => (
        <li key={i}>
          <NavItem
            route={route}
            isActive={currentPath === route.to}
            onClick={() => {
              closeMenu();
              router.push(route.to);
            }}
            isMobile
          />
        </li>
      ))}
      <li className="flex justify-center pt-4 mt-2 border-t border-[color:var(--card-border)]">
        <LocaleSwitcher mobile />
      </li>
    </ul>
  </motion.div>
);

export default MobileMenu;
