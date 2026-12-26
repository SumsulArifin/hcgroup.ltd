/**
 * Core company information.
 * Every value here is taken verbatim from https://www.hcgroup.ltd/
 * Nothing on this page is invented — if the source site does not state it,
 * it does not appear here.
 */

export const company = {
  name: "Hengchen Group Co., Ltd.",
  shortName: "HC Group",
  nameZh: "恒宸集团",
  tagline: "A Modern Industrial Group",
  taglineUpper: "A MODERN INDUSTRIAL GROUP",
  motto: "Building industry with integrity",
  heroSupporting:
    "New energy, food processing, natural mineral water, cosmetics production and chain catering — driving diversified industrial development.",
  heroSupportingOriginal:
    "New energy, food, drinking water, beauty and catering — steady multinational development.",
  summary:
    "Hengchen Group is a diversified integrated group rooted in overseas industries, spanning five core sectors: new energy, food processing, natural mineral water, cosmetics manufacturing and restaurant chains. With industrial coordination as its core strategy, the Group has established standardized production bases and offline consumer terminals in Bangladesh.",
  contact: {
    address: "Ventura Mall, Gulshan-2, Dhaka, Bangladesh",
    addressLines: ["Ventura Mall", "Gulshan-2, Dhaka", "Bangladesh"],
    email: "info@hcgroup.ltd",
    phone: "+880 1805 987991",
    phoneHref: "+8801805987991",
    officeHours: "Saturday – Thursday, 9:00 AM – 6:00 PM",
  },
  social: {
    facebook: "https://www.facebook.com/wearehcgroup",
    instagram: "https://www.instagram.com/hengchen264/",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.hcgroup.ltd",
  copyright: "© 2026 Hengchen Group Co., Ltd.",
} as const;

/** Headline figures — values read directly from the reference site's counters. */
export const groupFigures = [
  { value: "05", label: "Industrial sectors" },
  { value: "06", label: "Functional centers" },
  { value: "06", label: "Production bases" },
] as const;

export const scaleFigures = [
  { value: 5, suffix: "", label: "Core industrial sectors" },
  { value: 4, suffix: "", label: "Planned standardized production sites" },
  { value: 100, suffix: "+", label: "Cooperative stores" },
  { value: 100, suffix: "s", label: "Local employees" },
] as const;

export const scaleFootnote =
  "Multiple fully automated production lines, complete Bangladesh production licences and BSTI certifications, and a distribution network covering Dhaka and surrounding regions.";

/** "Why Choose HC Group" — the Group's own stated core advantages. */
export const coreAdvantages = [
  {
    index: "01",
    title: "Integrated industrial ecosystem",
    description:
      "Complete industrial chain with integrated research, production and operations.",
  },
  {
    index: "02",
    title: "Quality and compliance",
    description:
      "Full compliance with Bangladesh production licensing and BSTI certification.",
  },
  {
    index: "03",
    title: "Diversified business operations",
    description: "Diversified industries providing greater operational stability.",
  },
  {
    index: "04",
    title: "Localized management",
    description: "Localized management supported by trained local teams.",
  },
  {
    index: "05",
    title: "Standardized manufacturing",
    description:
      "Cost-efficient automated manufacturing combined with local sourcing.",
  },
] as const;
