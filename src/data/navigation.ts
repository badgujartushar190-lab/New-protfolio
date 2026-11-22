export interface NavItem {
  name: string;
  href: string;
  iconName: string;
}

export const NAV_ITEMS: NavItem[] = [
  { name: "Home", href: "#home", iconName: "Home" },
  { name: "Services", href: "#services", iconName: "Layers" },
  { name: "Portfolio", href: "#portfolio", iconName: "PlaySquare" },
  { name: "About", href: "#about", iconName: "User" },
  { name: "Contact", href: "#contact", iconName: "Send" }
];
