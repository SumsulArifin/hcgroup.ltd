import type { Metadata } from "next";
import Link from "next/link";
import { Download, FileText } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { ProductExplorer } from "@/components/sections/product-explorer";
import { CooperationCta } from "@/components/sections/cooperation-cta";
import { productsIntro, products } from "@/data/products";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Product Catalogue",
  description: productsIntro.description,
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Product Catalogue — HC Group",
    description: productsIntro.description,
    url: "/products",
    images: [{ url: "/images/sectors/cosmetics.jpg", width: 1200, height: 900, alt: "Hengchen Group cosmetics production workshop" }],
  },
};

const catalogueSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Hengchen Group product catalogue",
  numberOfItems: products.length,
  itemListElement: products.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: `${company.siteUrl}/products/${p.slug}`,
    name: p.name,
  })),
};

export default function ProductsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogueSchema) }}
      />

      <PageHero
        eyebrow={productsIntro.eyebrow}
        title={productsIntro.title}
        description={productsIntro.description}
        image="/images/sectors/cosmetics.jpg"
        imageAlt="Hengchen Group cosmetics production workshop"
        crumbs={[{ label: "Products" }]}
      />

      <Section className="bg-white">
        <Container>
          <Reveal>
            <ProductExplorer />
          </Reveal>

          {/* Catalogue */}
          <Reveal delay={0.1}>
            <div className="mt-16 grid gap-8 rounded-sm border border-hairline bg-mist p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <Eyebrow>Product catalogue</Eyebrow>
                <h2 className="display-sm mt-5">Request the full catalogue</h2>
                <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-ink-muted">
                  The Group does not currently publish a downloadable catalogue file.
                  Contact the team and we will send product specifications, pack sizes
                  and compliance documentation directly.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
                <Button asChild size="lg">
                  <Link href="/contact">
                    <FileText aria-hidden className="size-4" />
                    Request catalogue
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/downloads">
                    <Download aria-hidden className="size-4" />
                    Download centre
                  </Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CooperationCta image="/images/products/hengchen-beverages.jpg" />
    </>
  );
}
