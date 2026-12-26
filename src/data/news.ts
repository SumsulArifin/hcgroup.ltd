export const newsCategories = ["Group news", "Operational dynamics"] as const;
export type NewsCategory = (typeof newsCategories)[number];

export type Article = {
  slug: string;
  title: string;
  date: string;
  category: NewsCategory;
  /** Listing summary. Verbatim from source. */
  excerpt: string;
  /** Article body paragraphs. Verbatim from source. */
  body: string[];
  image: string;
  imageAlt: string;
};

export const articles: Article[] = [
  {
    slug: "mineral-water-certification",
    title: "Mineral water plant passes BSTI certification",
    date: "2026-02-05",
    category: "Operational dynamics",
    excerpt:
      "Our natural mineral water plant completes all required BSTI quality inspections.",
    body: [
      "The natural mineral water plant has successfully passed all BSTI quality inspections, confirming the safety and purity of our bottled products.",
    ],
    image: "/images/sectors/mineral-water.jpg",
    imageAlt: "Automated bottling line at the Hengchen Group mineral water plant",
  },
  {
    slug: "hengchen-industrial-park",
    title: "Hengchen Group breaks ground on standardized industrial park",
    date: "2026-01-20",
    category: "Group news",
    excerpt:
      "A new standardized industrial park begins construction in Bangladesh, hosting mineral water, cosmetics and food processing lines.",
    body: [
      "Hengchen Group has officially broken ground on a standardized industrial park in Bangladesh. The park will host production bases for natural mineral water, cosmetics manufacturing and food processing, bringing fully automated lines under one roof.",
      "The project underscores the Group's commitment to localized production and full supply chain integration.",
    ],
    image: "/images/facilities/industrial-park.jpg",
    imageAlt: "Hengchen Group standardized industrial park under construction",
  },
];

export const newsIntro = {
  eyebrow: "Information centre",
  title: "Group news and operational dynamics",
  description:
    "Major group meetings, project start-ups, strategic cooperation agreements and daily production and store operations.",
};

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
