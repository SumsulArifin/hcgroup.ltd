import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { NewsExplorer } from "@/components/sections/news-explorer";
import { CooperationCta } from "@/components/sections/cooperation-cta";
import { newsIntro } from "@/data/news";

export const metadata: Metadata = {
  title: "News & Information Centre",
  description: newsIntro.description,
  alternates: { canonical: "/news" },
  openGraph: {
    title: "News & Information Centre — HC Group",
    description: newsIntro.description,
    url: "/news",
    images: [{ url: "/images/facilities/industrial-park.jpg", width: 1200, height: 900, alt: "Hengchen Group industrial park" }],
  },
};

export default function NewsPage() {
  return (
    <>
      <PageHero
        eyebrow={newsIntro.eyebrow}
        title={newsIntro.title}
        description={newsIntro.description}
        image="/images/facilities/industrial-park.jpg"
        imageAlt="Hengchen Group industrial park"
        crumbs={[{ label: "News" }]}
      />

      <Section className="bg-white">
        <Container>
          <Reveal>
            <NewsExplorer />
          </Reveal>
        </Container>
      </Section>

      <CooperationCta />
    </>
  );
}
