import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { CareerForm } from "@/components/forms/career-form";
import { applyIntro, careersIntro, jobCategories } from "@/data/careers";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Careers",
  description: careersIntro.description,
  alternates: { canonical: "/careers" },
  openGraph: {
    title: "Careers — HC Group",
    description: careersIntro.description,
    url: "/careers",
    images: [{ url: "/images/sectors/chain-catering.jpg", width: 1200, height: 900, alt: "Hengchen Group team at a chain catering store" }],
  },
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow={careersIntro.eyebrow}
        title={careersIntro.title}
        description={careersIntro.description}
        image="/images/sectors/chain-catering.jpg"
        imageAlt="Hengchen Group team at a chain catering store"
        crumbs={[{ label: "Careers" }]}
      />

      {/* Roles */}
      <Section className="bg-white">
        <Container>
          <SectionHeading
            eyebrow="Positions"
            title="Roles we recruit for"
            description="Skills training and clear promotion channels across production, quality, sales, store operations and management."
          />

          <RevealGroup as="ol" className="mt-14 grid gap-px bg-hairline sm:grid-cols-2 lg:grid-cols-3">
            {jobCategories.map((job) => (
              <RevealItem
                as="li"
                key={job.index}
                className="group/job relative flex items-start gap-5 bg-white p-7 transition-colors duration-500 hover:bg-mist sm:p-8"
              >
                <span
                  aria-hidden
                  className="absolute left-0 top-0 h-full w-0.5 origin-top scale-y-0 bg-gold-500 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/job:scale-y-100"
                />
                <span className="numeral pt-1 text-[0.6875rem] text-gold-700">
                  {job.index}
                </span>
                <span className="text-[1.0625rem] font-medium leading-snug text-navy-800">
                  {job.name}
                </span>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Apply */}
      <Section className="bg-mist">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <Eyebrow>{applyIntro.eyebrow}</Eyebrow>
              <h2 className="display-sm mt-6">{applyIntro.title}</h2>
              <p className="mt-6 text-[0.9375rem] leading-[1.8] text-ink-muted">
                {applyIntro.description}
              </p>

              <div className="relative mt-10 aspect-4/3 overflow-hidden rounded-sm">
                <Image
                  src="/images/sectors/food-processing.jpg"
                  alt="Hengchen Group production team at work"
                  fill
                  sizes="(min-width: 1024px) 32vw, 100vw"
                  className="object-cover"
                />
              </div>

              <ul className="mt-10 space-y-4 border-t border-hairline pt-8 text-sm">
                <li className="flex items-center gap-3">
                  <Mail aria-hidden className="size-4 shrink-0 text-steel-600" />
                  <a
                    href={`mailto:${company.contact.email}`}
                    className="inline-block py-1 text-navy-800 link-underline"
                  >
                    {company.contact.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone aria-hidden className="size-4 shrink-0 text-steel-600" />
                  <a
                    href={`tel:${company.contact.phoneHref}`}
                    className="inline-block py-1 text-navy-800 link-underline"
                  >
                    {company.contact.phone}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-steel-600" />
                  <address className="not-italic leading-relaxed text-ink-muted">
                    {company.contact.address}
                  </address>
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
              <div className="rounded-sm border border-hairline bg-white p-7 sm:p-10">
                <CareerForm />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
