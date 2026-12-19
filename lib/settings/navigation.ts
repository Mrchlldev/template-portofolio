export type NavLink = {
  label: string;
  href: string;
  /** Two digit index shown next to the label. */
  index: string;
};

/** Header, mobile menu and theme switch copy. */
export const navigation = {
  brand: { text: "marcellino", accent: ".dev" },
  links: [
    { label: "About", href: "/about", index: "01" },
    { label: "Skill", href: "/skill", index: "02" },
    { label: "Project", href: "/project", index: "03" },
    { label: "Contact", href: "/contact", index: "04" },
  ] as NavLink[],
  cta: { label: "Let's talk", href: "/contact" },
  home: { label: "Home", href: "/" },
  menu: { open: "Open menu", close: "Close menu" },
  aria: {
    primary: "Primary",
    mobile: "Mobile",
    footer: "Footer",
  },
  theme: {
    toggle: "Toggle color theme",
    light: "Light mode",
    dark: "Dark mode",
  },
  progress: "Reading progress",
};
