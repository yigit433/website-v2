"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { AnimatePresence } from "framer-motion";

import Config from "../../yigit433.config";
import DesktopMenu from "./DesktopMenu";
import MobileMenu from "./MobileMenu";
import ToggleButton from "./ToggleButton";

const Navbar = () => {
  const [mobNavOpen, setMobNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = useTranslations("Navigation");
  const router = useRouter();
  const pathname = usePathname();

  const routes = [
    { name: t("home"), to: "/" },
    { name: t("aboutMe"), to: "/about-me" },
    { name: t("projects"), to: "/projects" },
    { name: t("repositories"), to: "/repositories" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pointer-events-none">
      <div className="pointer-events-auto mx-auto mt-3 px-4 max-w-5xl">
        <div
          className={`flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-500 border ${
            scrolled
              ? "border-[color:var(--card-border)] shadow-[var(--shadow-md)] backdrop-blur-xl"
              : "border-transparent shadow-none"
          }`}
          style={{
            backgroundColor: scrolled
              ? "color-mix(in srgb, var(--background) 80%, transparent)"
              : "transparent",
          }}
        >
          <h1
            className="display text-lg md:text-xl tracking-tight"
            style={{ color: "var(--foreground)" }}
          >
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
        </div>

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
      </div>
    </header>
  );
};

export default Navbar;
