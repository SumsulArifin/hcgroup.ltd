export type Project = {
  index: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const projectsIntro = {
  eyebrow: "Project presentation",
  title: "Production bases and projects",
  body: [
    "The Group currently operates an industrial park production base, a mineral water plant, a cosmetics production workshop, a central kitchen food processing plant, restaurant chain demonstration stores and new energy photovoltaic support projects.",
    "The factory buildings in the park are highly standardized, environmental protection facilities are complete, and production lines are highly automated. All projects strictly implement safe production and environmental protection control.",
  ],
};

export const projectHighlights = [
  { index: "01", title: "Localized integrated industrial projects" },
  { index: "02", title: "BSTI-compliant consumer goods upgrade projects" },
  { index: "03", title: "Low-carbon new energy pilot projects" },
  { index: "04", title: "Standardized restaurant chain expansion projects" },
] as const;

/**
 * Named projects. The first two carry the Group's own published copy;
 * the remainder are the production facilities the Group states it operates,
 * described only in the terms the source site uses.
 */
export const projects: Project[] = [
  {
    index: "01",
    slug: "industrial-park-phase-1",
    title: "Industrial Park — Phase 1",
    description:
      "Four standardized production bases across water, cosmetics, food and new energy.",
    image: "/images/facilities/industrial-park.jpg",
    imageAlt: "Hengchen Group standardized industrial park",
  },
  {
    index: "02",
    slug: "chain-catering-expansion",
    title: "Chain Catering Expansion",
    description:
      "Rolling out the standardized fast-food brand across Dhaka and beyond.",
    image: "/images/sectors/chain-catering.jpg",
    imageAlt: "Hengchen Group chain catering demonstration store",
  },
  {
    index: "03",
    slug: "mineral-water-plant",
    title: "Mineral Water Production",
    description:
      "A mineral water plant drawing on the Group's own water source, with automated filling lines and an independent quality inspection laboratory.",
    image: "/images/sectors/mineral-water.jpg",
    imageAlt: "Automated filling lines at the Hengchen Group mineral water plant",
  },
  {
    index: "04",
    slug: "cosmetics-workshop",
    title: "Cosmetics Manufacturing",
    description:
      "A cosmetics production workshop running closed, sterile lines under BSTI-compliant daily chemical production standards.",
    image: "/images/sectors/cosmetics.jpg",
    imageAlt: "Closed sterile workshop at the Hengchen Group cosmetics plant",
  },
  {
    index: "05",
    slug: "central-kitchen",
    title: "Food Processing",
    description:
      "A central kitchen food processing plant supplying pre-made ingredients, frozen meat products and agricultural by-product foods to the Group's restaurant network.",
    image: "/images/sectors/food-processing.jpg",
    imageAlt: "Central kitchen food processing plant operated by Hengchen Group",
  },
  {
    index: "06",
    slug: "new-energy-projects",
    title: "New Energy Projects",
    description:
      "Photovoltaic support projects on the Group's new energy campus, covering pilot assembly and equipment testing for distributed PV and energy storage.",
    image: "/images/sectors/new-energy.jpg",
    imageAlt: "Photovoltaic support project on the Hengchen Group new energy campus",
  },
];

export const projectNote =
  "All projects strictly implement safe production and environmental protection control.";

export const partnerTypes = [
  "Supermarket partners",
  "Raw material suppliers",
  "Government and business partners",
  "International trade partners",
] as const;

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
