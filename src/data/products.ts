export type ProductSpec = { label: string; value: string };

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  /** Short descriptor used on cards. Verbatim from source. */
  tagline: string;
  /** Full product description from the detail page. Verbatim from source. */
  description: string;
  features: string[];
  specs: ProductSpec[];
  image: string;
  imageAlt: string;
};

export const productCategories = [
  "Hair Care",
  "Cleansing",
  "Skin Care",
  "Beverages",
] as const;

export type ProductCategory = (typeof productCategories)[number];

export const products: Product[] = [
  {
    slug: "hengchen-shampoo",
    name: "Hengchen Botanical Shampoo",
    category: "Hair Care",
    tagline: "Gentle daily cleansing with plant-derived surfactants",
    description:
      "A sulphate-free daily shampoo produced on our automated cosmetics line. Plant-derived surfactants lift oil and build-up without stripping the scalp, while conditioning polymers leave hair soft and easy to comb.",
    features: [
      "Sulphate-free, silicone-light formula",
      "Suitable for daily use on all hair types",
      "Produced under GMP cosmetic workshop standards",
    ],
    specs: [
      { label: "Volume", value: "250 ml / 500 ml" },
      { label: "Format", value: "Liquid, pearlised" },
      { label: "pH", value: "5.5" },
      { label: "Shelf life", value: "36 months" },
    ],
    image: "/images/products/hengchen-shampoo.jpg",
    imageAlt: "Hengchen Botanical Shampoo bottle",
  },
  {
    slug: "hengchen-soap",
    name: "Hengchen Nourishing Soap Bar",
    category: "Cleansing",
    tagline: "Cold-process bar enriched with plant oils",
    description:
      "A cold-process soap bar enriched with plant oils, produced in our cosmetics workshop for a rich, gentle lather that cleanses without drying.",
    features: [
      "Cold-process, plant-oil enriched",
      "Gentle daily cleansing for face and body",
      "Made under GMP cosmetic standards",
    ],
    specs: [
      { label: "Net weight", value: "100 g" },
      { label: "Format", value: "Bar" },
      { label: "pH", value: "9.5" },
      { label: "Shelf life", value: "24 months" },
    ],
    image: "/images/products/hengchen-soap.jpg",
    imageAlt: "Hengchen Nourishing Soap Bar",
  },
  {
    slug: "hengchen-cream",
    name: "Hengchen Repair Cream",
    category: "Skin Care",
    tagline: "Rich barrier cream for dry and stressed skin",
    description:
      "A rich barrier cream for dry and stressed skin. Deeply moisturizing lipids and ceramides help restore the skin barrier and lock in hydration.",
    features: [
      "Deep barrier repair formula",
      "For dry and stressed skin",
      "Produced under GMP cosmetic standards",
    ],
    specs: [
      { label: "Volume", value: "50 g" },
      { label: "Format", value: "Jar" },
      { label: "Skin type", value: "Dry" },
      { label: "Shelf life", value: "36 months" },
    ],
    image: "/images/products/hengchen-cream.jpg",
    imageAlt: "Hengchen Repair Cream jar",
  },
  {
    slug: "hengchen-moisturizer",
    name: "Hengchen Daily Moisturizer",
    category: "Skin Care",
    tagline: "Lightweight hydration for everyday wear",
    description:
      "A lightweight daily moisturizer that hydrates without heaviness, ideal for everyday wear in warm, humid climates.",
    features: [
      "Lightweight, non-greasy hydration",
      "Suitable for daily use",
      "Made under GMP cosmetic standards",
    ],
    specs: [
      { label: "Volume", value: "100 ml" },
      { label: "Format", value: "Pump" },
      { label: "Skin type", value: "All" },
      { label: "Shelf life", value: "36 months" },
    ],
    image: "/images/products/hengchen-moisturizer.jpg",
    imageAlt: "Hengchen Daily Moisturizer pump bottle",
  },
  {
    slug: "hengchen-beverages",
    name: "Hengchen Beverage Range",
    category: "Beverages",
    tagline: "Natural mineral water and fruit drinks from our own plant",
    description:
      "Natural mineral water and fruit drinks produced in our own plant from our own water source, with fully automated filling lines.",
    features: [
      "Natural mineral water from our own source",
      "Fruit drinks from selected fruits",
      "Automated filling and strict quality control",
    ],
    specs: [
      { label: "Format", value: "PET bottles" },
      { label: "Volume", value: "500 ml / 1 L" },
      { label: "Source", value: "Own water source" },
      { label: "Compliance", value: "BSTI certified" },
    ],
    image: "/images/products/hengchen-beverages.jpg",
    imageAlt: "Hengchen Beverage Range bottles",
  },
];

export const productsIntro = {
  eyebrow: "Our consumer brands",
  title: "Everyday care and beverage products, made in our own plants",
  description:
    "Personal care and beverage products manufactured across the Group's cosmetics workshop, mineral water plant and food processing base.",
};

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
