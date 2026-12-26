import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { CooperationForm } from "@/components/forms/cooperation-form";
import {
  cooperationChannels,
  cooperationContact,
  cooperationIntro,
  investorDisclosures,
} from "@/data/cooperation";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Business Cooperation & Investor Relations",
  description: cooperationIntro.description,
  alternates: { canonical: "/cooperation" },
  openGraph: {
    title: "Business Cooperation & Investor Relations — HC Group",
    description: cooperationIntro.description,
    url: "/cooperation",
    images: [{ url: "/images/sectors/new-energy.jpg", width: 1200, height: 900, alt: "Hengchen Group new energy investment project" }],
  },
};

export default function CooperationPage() {
  return (
    <>
      <PageHero
        eyebrow={cooperationIntro.eyebrow}
        title={cooperationIntro.title}
        description={cooperationIntro.description}
        image="/images/sectors/new-energy.jpg"
        imageAlt="Hengchen Group new energy investment project"
        crumbs={[{ label: "Business Cooperation" }]}
      />

      {/* Cooperation channels */}
      <Section className="bg-white">
        <Container>
          <SectionHeading
            eyebrow="Cooperation"
            title="Three ways to work with the Group"
            description="Investment cooperation, supply chain partnership and franchise enquiries — handled by the Group's investment and cooperation desk."
          />

          <RevealGroup as="ol" className="mt-14 grid gap-5 lg:grid-cols-3 lg:gap-6">
            {cooperationChannels.map((c) => (
              <RevealItem
                as="li"
                key={c.index}
                className="group/ch flex flex-col rounded-sm border border-hairline p-7 transition-[border-color,transform] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-navy-200 sm:p-8"
              >
                <span className="numeral text-[0.6875rem] text-gold-700">{c.index}</span>
                <h3 className="mt-6 text-xl font-semibold leading-snug text-navy-800">
                  {c.name}
                </h3>
                <span aria-hidden className="mt-5 block h-px w-10 bg-gold-500" />
                <p className="mt-5 text-[0.9375rem] leading-relaxed text-ink-muted">
                  {c.description}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Investor relations */}
      <Section className="bg-navy-900">
        <Container>
          <SectionHeading
            tone="light"
            eyebrow="Investor information"
            title="Transparent, prudent, long-term"
            description="Basic information for partners and investors on business scale, operating status and development planning."
          />

          <RevealGroup
            as="ol"
            className="mt-14 grid gap-px overflow-hidden rounded-sm border border-white/12 bg-white/12 sm:grid-cols-2"
          >
            {investorDisclosures.map((d) => (
              <RevealItem
                as="li"
                key={d.index}
                className="bg-navy-900 p-7 transition-colors duration-500 hover:bg-navy-800 sm:p-9"
              >
                <span className="numeral text-[0.6875rem] text-gold-400">{d.index}</span>
                <h3 className="mt-5 text-lg font-semibold text-white">{d.name}</h3>
                <p className="mt-3.5 text-[0.9375rem] leading-relaxed text-white/60">
                  {d.description}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Contact desk + form */}
      <Section className="bg-mist">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <Eyebrow>{cooperationContact.eyebrow}</Eyebrow>
              <h2 className="display-sm mt-6">{cooperationContact.title}</h2>
              <p className="mt-6 text-[0.9375rem] leading-[1.8] text-ink-muted">
                {cooperationContact.description}
              </p>

              <ul className="mt-10 space-y-5 border-t border-hairline pt-8">
                <li className="flex items-start gap-4">
                  <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-steel-600" />
                  <div>
                    <p className="eyebrow text-ink-faint">Email</p>
                    <a
                      href={`mailto:${company.contact.email}`}
                      className="mt-0.5 inline-block py-1.5 text-[0.9375rem] text-navy-800 link-underline"
                    >
                      {company.contact.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Phone aria-hidden className="mt-0.5 size-4 shrink-0 text-steel-600" />
                  <div>
                    <p className="eyebrow text-ink-faint">Phone</p>
                    <a
                      href={`tel:${company.contact.phoneHref}`}
                      className="mt-0.5 inline-block py-1.5 text-[0.9375rem] text-navy-800 link-underline"
                    >
                      {company.contact.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-steel-600" />
                  <div>
                    <p className="eyebrow text-ink-faint">Address</p>
                    <address className="mt-1.5 not-italic leading-relaxed text-[0.9375rem] text-ink-muted">
                      {company.contact.address}
                    </address>
                  </div>
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
              <div className="rounded-sm border border-hairline bg-white p-7 sm:p-10">
                <h2 className="display-sm">Submit a cooperation proposal</h2>
                <p className="mt-4 text-[0.9375rem] text-ink-muted">
                  Tell us about your proposal and the Group will respond directly.
                </p>
                <div className="mt-9">
                  <CooperationForm />
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
