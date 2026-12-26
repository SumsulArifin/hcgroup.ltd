import type { Metadata } from "next";
import Image from "next/image";
import { FlaskConical, Leaf, ShieldCheck, Users } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Container, Section } from "@/components/ui/container";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { CooperationCta } from "@/components/sections/cooperation-cta";
import { responsibilityIntro, responsibilityPillars } from "@/data/responsibility";

export const metadata: Metadata = {
  title: "Social Responsibility",
  description: responsibilityIntro.description,
  alternates: { canonical: "/responsibility" },
  openGraph: {
    title: "Social Responsibility — HC Group",
    description: responsibilityIntro.description,
    url: "/responsibility",
    images: [{ url: "/images/sectors/mineral-water.jpg", width: 1200, height: 900, alt: "Quality inspection at a Hengchen Group production base" }],
  },
};

const ICONS = {
  shield: ShieldCheck,
  leaf: Leaf,
  flask: FlaskConical,
  users: Users,
} as const;

export default function ResponsibilityPage() {
  return (
    <>
      <PageHero
        eyebrow={responsibilityIntro.eyebrow}
        title={responsibilityIntro.title}
        description={responsibilityIntro.description}
        image="/images/sectors/mineral-water.jpg"
        imageAlt="Quality inspection at a Hengchen Group production base"
        crumbs={[{ label: "Responsibility" }]}
      />

      <Section className="bg-white">
        <Container>
          <RevealGroup as="ol" className="divide-y divide-hairline border-y border-hairline">
            {responsibilityPillars.map((pillar) => {
              const Icon = ICONS[pillar.icon];
              return (
                <RevealItem as="li" key={pillar.index}>
                  <div className="group/pillar grid gap-7 py-10 lg:grid-cols-12 lg:gap-12 lg:py-14">
                    <div className="flex items-start gap-6 lg:col-span-5">
                      <span className="numeral shrink-0 pt-2 text-[0.6875rem] text-gold-700">
                        {pillar.index}
                      </span>
                      <div>
                        <span className="flex size-12 items-center justify-center rounded-full bg-leaf-400/12 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/pillar:scale-105">
                          <Icon
                            aria-hidden
                            className="size-5 text-leaf-600"
                            strokeWidth={1.5}
                          />
                        </span>
                        <h2 className="mt-6 font-display text-xl font-semibold tracking-[-0.02em] text-navy-800 sm:text-2xl">
                          {pillar.name}
                        </h2>
                      </div>
                    </div>

                    <p className="text-[1.0625rem] leading-[1.8] text-ink-muted lg:col-span-6 lg:col-start-7 lg:pt-2">
                      {pillar.description}
                    </p>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </Container>
      </Section>

      {/* Closing statement */}
      <Section className="relative isolate overflow-hidden bg-navy-900">
        <Image
          src="/images/sectors/food-processing.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-20"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-900/60"
        />

        <Container className="relative">
          <Reveal className="max-w-3xl">
            <Eyebrow tone="gold">Growing together</Eyebrow>
            <p className="mt-8 font-display text-2xl font-medium leading-[1.45] tracking-[-0.02em] text-white sm:text-3xl">
              &ldquo;While developing its business, the Group actively fulfils its
              responsibilities to the environment, consumers, employees and the
              community.&rdquo;
            </p>
          </Reveal>
        </Container>
      </Section>

      <CooperationCta image="/images/sectors/chain-catering.jpg" />
    </>
  );
}
