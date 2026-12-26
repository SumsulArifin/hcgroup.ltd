import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { CooperationCta } from "@/components/sections/cooperation-cta";
import {
  capabilitiesIntro,
  coreAdvantagesSection,
  manufacturingCapacity,
  productionSites,
  researchDevelopment,
  supplyChain,
} from "@/data/capabilities";

export const metadata: Metadata = {
  title: "Production & Capabilities",
  description: capabilitiesIntro.description,
  alternates: { canonical: "/capabilities" },
  openGraph: {
    title: "Production & Capabilities — HC Group",
    description: capabilitiesIntro.description,
    url: "/capabilities",
    images: [{ url: "/images/sectors/mineral-water.jpg", width: 1200, height: 900, alt: "Automated filling line at a Hengchen Group production base" }],
  },
};

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow={capabilitiesIntro.eyebrow}
        title={capabilitiesIntro.title}
        description={capabilitiesIntro.description}
        image="/images/sectors/mineral-water.jpg"
        imageAlt="Automated filling line at a Hengchen Group production base"
        crumbs={[{ label: "Capabilities" }]}
      />

      {/* 01 — Production sites */}
      <Section className="bg-white">
        <Container>
          <SectionHeading
            eyebrow={productionSites.eyebrow}
            title={productionSites.title}
            description={productionSites.note}
          />

          <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {productionSites.items.map((site) => (
              <RevealItem
                key={site.index}
                className="group/site flex flex-col overflow-hidden rounded-sm border border-hairline bg-white transition-[border-color,box-shadow] duration-500 hover:border-navy-200 hover:shadow-[0_24px_54px_-26px_rgba(16,44,70,0.3)]"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-mist">
                  <Image
                    src={site.image}
                    alt={site.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
                    className="object-cover transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover/site:scale-[1.06]"
                  />
                  <span className="numeral absolute left-4 top-4 rounded-full bg-navy-900/85 px-2.5 py-1 text-[0.625rem] text-gold-300 backdrop-blur-sm">
                    {site.index}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-[1.0625rem] font-semibold leading-snug text-navy-800">
                    {site.name}
                  </h3>
                  <ul className="mt-5 space-y-2.5">
                    {site.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-sm text-ink-muted">
                        <span aria-hidden className="mt-1.5 size-1 shrink-0 rounded-full bg-gold-500" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* 02 — Manufacturing capacity */}
      <Section className="bg-navy-900">
        <Container>
          <SectionHeading
            tone="light"
            eyebrow={manufacturingCapacity.eyebrow}
            title={manufacturingCapacity.title}
            description={manufacturingCapacity.note}
          />

          <RevealGroup className="mt-14 grid gap-6 lg:grid-cols-3">
            {manufacturingCapacity.workshops.map((w) => (
              <RevealItem
                key={w.name}
                className="rounded-sm border border-white/12 bg-navy-950/45 p-7 transition-colors duration-500 hover:border-gold-500/40 sm:p-8"
              >
                <h3 className="text-lg font-semibold text-white">{w.name}</h3>
                <ol className="mt-7 space-y-0">
                  {w.steps.map((step, i) => (
                    <li key={step} className="flex items-start gap-4">
                      <span className="flex flex-col items-center">
                        <span className="numeral flex size-7 shrink-0 items-center justify-center rounded-full border border-gold-500/40 text-[0.625rem] text-gold-400">
                          {i + 1}
                        </span>
                        {i < w.steps.length - 1 && (
                          <span aria-hidden className="h-8 w-px bg-white/12" />
                        )}
                      </span>
                      <span className="pt-1 text-[0.9375rem] text-white/75">{step}</span>
                    </li>
                  ))}
                </ol>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* 03 — Supply chain */}
      <Section className="bg-white">
        <Container>
          <SectionHeading eyebrow={supplyChain.eyebrow} title={supplyChain.title} />

          <RevealGroup as="ol" className="mt-14 grid gap-px bg-hairline sm:grid-cols-2 lg:grid-cols-4">
            {supplyChain.stages.map((stage, i) => (
              <RevealItem
                as="li"
                key={stage.index}
                className="group/stage relative bg-white p-7 transition-colors duration-500 hover:bg-mist sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="numeral text-[0.6875rem] text-gold-700">{stage.index}</span>
                  {i < supplyChain.stages.length - 1 && (
                    <ArrowRight
                      aria-hidden
                      className="hidden size-4 text-hairline transition-colors duration-500 group-hover/stage:text-steel-400 lg:block"
                    />
                  )}
                </div>
                <h3 className="mt-6 text-[1.0625rem] font-semibold leading-snug text-navy-800">
                  {stage.name}
                </h3>
                <p className="mt-3.5 text-sm leading-relaxed text-ink-muted">
                  {stage.description}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* 04 — R&D */}
      <Section className="bg-mist">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <Eyebrow>{researchDevelopment.eyebrow}</Eyebrow>
              <h2 className="display-sm mt-6">{researchDevelopment.title}</h2>
              <p className="mt-7 text-[0.9375rem] leading-relaxed text-ink-muted">
                {researchDevelopment.note}
              </p>

              <div className="relative mt-10 aspect-16/10 overflow-hidden rounded-sm">
                <Image
                  src="/images/sectors/cosmetics.jpg"
                  alt="Independent laboratory at a Hengchen Group production site"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <RevealGroup
              as="ol"
              className="divide-y divide-hairline border-y border-hairline lg:col-span-6 lg:col-start-7"
            >
              {researchDevelopment.labs.map((lab, i) => (
                <RevealItem as="li" key={lab.name}>
                  <div className="group/lab flex gap-6 py-8 sm:gap-10">
                    <span className="numeral shrink-0 pt-1 text-[0.6875rem] text-gold-700">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-navy-800 transition-colors duration-400 group-hover/lab:text-steel-600">
                        {lab.name}
                      </h3>
                      <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-muted">
                        {lab.description}
                      </p>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </Container>
      </Section>

      {/* 05 — Core advantages */}
      <Section className="bg-white">
        <Container>
          <SectionHeading
            eyebrow={coreAdvantagesSection.eyebrow}
            title={coreAdvantagesSection.title}
          />

          <RevealGroup as="ol" className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {coreAdvantagesSection.items.map((item, i) => (
              <RevealItem
                as="li"
                key={item}
                className="group/ca flex flex-col rounded-sm border border-hairline p-7 transition-[border-color,transform] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-navy-200 sm:p-8"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-leaf-400/12">
                  <Check aria-hidden className="size-4 text-leaf-600" strokeWidth={2.4} />
                </span>
                <span className="numeral mt-6 text-[0.6875rem] text-ink-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-navy-800">{item}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <CooperationCta image="/images/sectors/food-processing.jpg" />
    </>
  );
}
