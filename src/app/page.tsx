import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { Introduction } from "@/components/sections/introduction";
import { SectorsGrid } from "@/components/sections/sectors-grid";
import { CapabilitiesOverview } from "@/components/sections/capabilities-overview";
import { ProductsShowcase } from "@/components/sections/products-showcase";
import { ProjectsPreview } from "@/components/sections/projects-preview";
import { NewsPreview } from "@/components/sections/news-preview";
import { WhyHcGroup } from "@/components/sections/why-hc-group";
import { CooperationCta } from "@/components/sections/cooperation-cta";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: `${company.name} | HC Group`,
  description: company.summary,
  alternates: { canonical: "/" },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: company.name,
  url: company.siteUrl,
  publisher: { "@type": "Organization", name: company.name },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <Hero />
      <Introduction />
      <SectorsGrid />
      <CapabilitiesOverview />
      <ProductsShowcase />
      <ProjectsPreview />
      <NewsPreview />
      <WhyHcGroup />
      <CooperationCta />
    </>
  );
}
