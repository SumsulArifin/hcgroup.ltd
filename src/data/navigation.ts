import { sectors } from "./sectors";
import { products } from "./products";

export type NavChild = {
  label: string;
  href: string;
  description?: string;
  index?: string;
};

export type NavItem = {
  index: string;
  label: string;
  href: string;
  children?: NavChild[];
  columns?: 1 | 2;
};

export const mainNav: NavItem[] = [
  { index: "01", label: "About", href: "/about" },
  {
    index: "02",
    label: "Sectors",
    href: "/sectors",
    children: sectors.map((s) => ({
      index: s.index,
      label: s.name,
      href: `/sectors/${s.slug}`,
      description: s.short,
    })),
  },
  { index: "03", label: "Capabilities", href: "/capabilities" },
  {
    index: "04",
    label: "Products",
    href: "/products",
    children: products.map((p, i) => ({
      index: String(i + 1).padStart(2, "0"),
      label: p.name,
      href: `/products/${p.slug}`,
      description: p.tagline,
    })),
  },
  { index: "05", label: "News", href: "/news" },
  { index: "06", label: "Projects", href: "/projects" },
  { index: "07", label: "Careers", href: "/careers" },
  { index: "08", label: "Cooperation", href: "/cooperation" },
  { index: "09", label: "Responsibility", href: "/responsibility" },
  { index: "10", label: "Contact", href: "/contact" },
];

export const footerNav = {
  navigate: [
    { label: "About", href: "/about" },
    { label: "Sectors", href: "/sectors" },
    { label: "Capabilities", href: "/capabilities" },
    { label: "Products", href: "/products" },
    { label: "News", href: "/news" },
    { label: "Projects", href: "/projects" },
    { label: "Careers", href: "/careers" },
    { label: "Business Cooperation", href: "/cooperation" },
    { label: "Responsibility", href: "/responsibility" },
    { label: "Contact", href: "/contact" },
  ],
  sectors: sectors.map((s) => ({
    label: s.name,
    href: `/sectors/${s.slug}`,
  })),
};
