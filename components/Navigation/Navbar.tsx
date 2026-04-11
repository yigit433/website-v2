"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { AnimatePresence } from "framer-motion";

import Config from "../../yigit433.config";
import DesktopMenu from "./DesktopMenu";
import MobileMenu from "./MobileMenu";
import ToggleButton from "./ToggleButton";

const Navbar = () => {
  const [mobNavOpen, setMobNavOpen] = useState(false);
  const t = useTranslations("Navigation");
  const router = useRouter();
  const pathname = usePathname();

  const routes = [
    { name: t("home"), to: "/" },
    { name: t("aboutMe"), to: "/about-me" },
    { name: t("projects"), to: "/projects" },
    { name: t("repositories"), to: "/repositories" },
  ];

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 px-6 lg:px-10 py-3.5 flex justify-between items-center backdrop-blur-xl border-b border-[color:var(--card-border)]"
      style={{ backgroundColor: "color-mix(in srgb, var(--background) 70%, transparent)" }}
    >
      <h1 className="display text-xl md:text-[1.35rem] tracking-tight text-[color:var(--color-nightblue-light)] dark:text-[color:var(--color-babyblue)]">
        {Config.siteName}
      </h1>

      <DesktopMenu
        routes={routes}
        currentPath={pathname}
        router={router}
      />

      <ToggleButton
        open={mobNavOpen}
        toggle={() => setMobNavOpen(!mobNavOpen)}
      />

      <AnimatePresence>
        {mobNavOpen && (
          <MobileMenu
            routes={routes}
            currentPath={pathname}
            closeMenu={() => setMobNavOpen(false)}
            router={router}
          />
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
