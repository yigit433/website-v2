import NavItem from "./NavItem";
import ThemeButton from "./ThemeToggle";
import LocaleSwitcher from "./LocaleSwitcher";
import CommandPaletteTrigger from "@/components/CommandPalette/CommandPaletteTrigger";
import SkinPicker from "@/components/Theme/SkinPicker";

type Props = {
  routes: { name: string; to: string }[];
  currentPath: string;
  router: { push: (href: string) => void };
};

const DesktopMenu = ({ routes, currentPath, router }: Props) => (
  // Six labels need ~950px on one line (Turkish and Albanian are the widest).
  <ul className="max-[960px]:hidden flex items-center gap-1">
    {routes.map((route, i) => (
      <NavItem key={i} route={route} isActive={currentPath === route.to} router={router} />
    ))}
    <li className="mx-2 h-5 w-px bg-[color:var(--card-border)]" aria-hidden="true" />
    <CommandPaletteTrigger />
    <LocaleSwitcher />
    <SkinPicker />
    <ThemeButton />
  </ul>
);

export default DesktopMenu;
