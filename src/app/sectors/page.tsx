import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Container, Section } from "@/components/ui/container";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { CooperationCta } from "@/components/sections/cooperation-cta";
import { sectors, sectorsIntro } from "@/data/sectors";

export const metadata: Metadata = {
  title: "Industrial Sectors",
  description: sectorsIntro.description,
  alternates: { canonical: "/sectors" },
  openGraph: {
    title: "Industrial Sectors — HC Group",
    description: sectorsIntro.description,
    url: "/sectors",
    images: [{ url: "/images/sectors/new-energy.jpg", width: 1200, height: 900, alt: "Hengchen Group new energy project site" }],
  },
};

export default function SectorsPage() {
  return (
    <>
      <PageHero
        eyebrow={sectorsIntro.eyebrow}
        title={sectorsIntro.title}
        description={sectorsIntro.description}
        image="/images/sectors/new-energy.jpg"
        imageAlt="Hengchen Group new energy project site"
        crumbs={[{ label: "Sectors" }]}
      />

      <Section className="bg-white">
        <Container>
          <RevealGroup as="ol" className="divide-y divide-hairline border-y border-hairline">
            {sectors.map((sector, i) => (
              <RevealItem as="li" key={sector.slug}>
                <Link
                  href={`/sectors/${sector.slug}`}
                  className="group/row grid gap-8 py-10 transition-colors duration-500 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-12"
                >
                  {/* Index */}
                  <div className="flex items-center gap-5 lg:col-span-1 lg:block">
                    <span className="numeral text-[0.6875rem] text-gold-700">
                      {sector.index}
                    </span>
                  </div>

                  {/* Image */}
                  <div className="relative aspect-16/10 overflow-hidden rounded-sm bg-mist lg:col-span-4 lg:aspect-4/3">
                    <Image
                      src={sector.image}
                      alt={sector.imageAlt}
                      fill
                      priority={i < 2}
                      sizes="(min-width: 1024px) 32vw, 100vw"
                      className="object-cover transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover/row:scale-[1.06]"
                    />
                  </div>

                  {/* Copy */}
                  <div className="lg:col-span-6">
                    <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-navy-800 transition-colors duration-300 group-hover/row:text-steel-600 sm:text-3xl">
                      {sector.name}
                    </h2>
                    <p className="mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-ink-muted">
                      {sector.short}
                    </p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {sector.capabilities.map((c) => (
                        <li
                          key={c}
                          className="rounded-full border border-hairline px-3.5 py-1.5 text-xs text-ink-muted transition-colors duration-300 group-hover/row:border-navy-200"
                        >
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Arrow */}
                  <div className="lg:col-span-1 lg:justify-self-end">
                    <span className="inline-flex size-12 items-center justify-center rounded-full border border-hairline text-navy-800 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover/row:border-navy-800 group-hover/row:bg-navy-800 group-hover/row:text-white">
                      <ArrowUpRight aria-hidden className="size-4.5" />
                    </span>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.1}>
            <div className="mt-16 grid gap-10 rounded-sm bg-mist p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <Eyebrow>One supply chain</Eyebrow>
                <h2 className="display-sm mt-5">
                  Five sectors coordinated through a single industrial system
                </h2>
              </div>
              <p className="text-[0.9375rem] leading-relaxed text-ink-muted lg:col-span-5">
                The Group adheres to a development model based on interaction and resource
                sharing across industries — covering research and development, manufacturing,
                supply chain and end sales.
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CooperationCta />
    </>
  );
}
