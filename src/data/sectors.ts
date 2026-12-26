export type Sector = {
  index: string;
  slug: string;
  name: string;
  /** Short descriptor used on cards and in navigation. Verbatim from source. */
  short: string;
  /** Full body copy from the sector detail page. Verbatim from source. */
  body: string[];
  capabilities: string[];
  image: string;
  imageAlt: string;
};

export const sectors: Sector[] = [
  {
    index: "01",
    slug: "new-energy",
    name: "New Energy",
    short:
      "Clean energy projects and the production and operation of photovoltaic support equipment.",
    body: [
      "We focus on the development of clean energy projects and on the production and operation of photovoltaic support equipment, planning distributed photovoltaic and energy-storage support projects.",
      "We adhere to environmental protection standards and to green, low-carbon development, contributing to the construction of a complete new energy industrial chain.",
    ],
    capabilities: [
      "Distributed photovoltaic planning",
      "Energy storage support projects",
      "PV mounting equipment production",
    ],
    image: "/images/sectors/new-energy.jpg",
    imageAlt: "Photovoltaic array at a Hengchen Group new energy project site",
  },
  {
    index: "02",
    slug: "food-processing",
    name: "Food Processing",
    short:
      "Agricultural by-product foods, pre-made ingredients and frozen meat products for catering nationwide.",
    body: [
      "We process agricultural by-product foods, pre-made ingredients and frozen meat products for catering nationwide.",
      "Every product follows strict quality control and cold-chain management from raw material to delivery.",
    ],
    capabilities: [
      "Pre-made ingredient production",
      "Frozen meat processing",
      "Central kitchen supply",
    ],
    image: "/images/sectors/food-processing.jpg",
    imageAlt: "Food processing line at a Hengchen Group production base",
  },
  {
    index: "03",
    slug: "mineral-water",
    name: "Natural Mineral Water",
    short:
      "Own water source and plant, automated filling lines, drinking water and natural mineral water.",
    body: [
      "We operate our own water source and plant with automated filling lines, producing drinking water and natural mineral water.",
      "Every batch is tested in our independent laboratory and complies with BSTI quality standards.",
    ],
    capabilities: [
      "Water source management",
      "Automated filling lines",
      "Quality lab testing",
    ],
    image: "/images/sectors/mineral-water.jpg",
    imageAlt: "Automated bottling line at the Hengchen Group mineral water plant",
  },
  {
    index: "04",
    slug: "cosmetics",
    name: "Cosmetics Production",
    short:
      "Own plant with full registration, R&D and production: shampoo, soap, cream and moisturizer.",
    body: [
      "We run our own plant with full registration, R&D and production of shampoo, soap, cream and moisturizer.",
      "Production follows GMP standards in closed, sterile workshops with BSTI-compliant quality control.",
    ],
    capabilities: ["Formula R&D", "Sterile filling", "BSTI compliance"],
    image: "/images/sectors/cosmetics.jpg",
    imageAlt: "Sterile cosmetics manufacturing workshop operated by Hengchen Group",
  },
  {
    index: "05",
    slug: "chain-catering",
    name: "Chain Catering",
    short:
      "A standardized fast food chain brand with unified supply chain, cooking standards and store management.",
    body: [
      "We operate a standardized fast food chain brand with unified supply chain, cooking standards and store management.",
      "Cooperative stores grow under a consistent brand experience and operating system.",
    ],
    capabilities: [
      "Unified supply chain",
      "Standardized recipes",
      "Store operations",
    ],
    image: "/images/sectors/chain-catering.jpg",
    imageAlt: "Hengchen Group standardized chain catering store",
  },
];

export const sectorsIntro = {
  eyebrow: "Industrial sectors",
  title: "Five sectors, one supply chain",
  description:
    "Standardized production sites, a complete supply chain system and advanced equipment across every sector.",
};

export function getSector(slug: string) {
  return sectors.find((s) => s.slug === slug);
}

export function getOtherSectors(slug: string) {
  return sectors.filter((s) => s.slug !== slug);
}
