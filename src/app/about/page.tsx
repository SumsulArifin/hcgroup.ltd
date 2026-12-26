import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Quote } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { Counter } from "@/components/ui/counter";
import { CooperationCta } from "@/components/sections/cooperation-cta";
import {
  aboutIntro,
  businessSegments,
  chairmanMessage,
  credentials,
  culture,
  groupProfile,
  managerMessage,
  organization,
  timeline,
} from "@/data/about";

export const metadata: Metadata = {
  title: "About Hengchen Group",
  description:
    "A comprehensive modern industrial enterprise. Group profile, Chairman's and General Manager's messages, strategic segments, development timeline, corporate culture, organizational structure and credentials.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Hengchen Group — HC Group",
    description: aboutIntro.description,
    url: "/about",
    images: [{ url: "/images/facilities/industrial-park.jpg", width: 1200, height: 900, alt: "Hengchen Group standardized industrial park" }],
  },
};

function Message({
  data,
  image,
  imageAlt,
  reverse = false,
}: {
  data: typeof chairmanMessage;
  image: string;
  imageAlt: string;
  reverse?: boolean;
}) {
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <Reveal
        from={reverse ? "right" : "left"}
        className={
          reverse
            ? "lg:col-span-5 lg:col-start-8 lg:row-start-1"
            : "lg:col-span-5"
        }
      >
        <div className="relative aspect-4/5 overflow-hidden rounded-sm bg-navy-900">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(min-width: 1024px) 38vw, 100vw"
            className="object-cover opacity-85"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/15 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-7">
            <Quote aria-hidden className="size-7 text-gold-400" strokeWidth={1.3} />
            <p className="mt-4 text-sm font-medium text-white">{data.signature}</p>
          </div>
        </div>
      </Reveal>

      <div className={reverse ? "lg:col-span-6" : "lg:col-span-6 lg:col-start-7"}>
        <Reveal>
          <Eyebrow>{data.eyebrow}</Eyebrow>
          <h2 className="display-sm mt-6">{data.title}</h2>
          <p className="mt-7 text-[1.0625rem] font-medium text-navy-800">
            {data.salutation}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-6 space-y-5 text-[0.9375rem] leading-[1.8] text-ink-muted">
            {data.paragraphs.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={aboutIntro.eyebrow}
        title={aboutIntro.title}
        description={aboutIntro.description}
        image="/images/facilities/industrial-park.jpg"
        imageAlt="Hengchen Group standardized industrial park"
        crumbs={[{ label: "About" }]}
      />

      {/* 01 — Group profile */}
      <Section className="bg-white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <Eyebrow>{groupProfile.eyebrow}</Eyebrow>
              <h2 className="display-md mt-6">{groupProfile.title}</h2>

              <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-hairline pt-8">
                {[
                  { value: 5, label: "Industrial sectors" },
                  { value: 6, label: "Functional centers" },
                  { value: 6, label: "Production bases" },
                ].map((f) => (
                  <div key={f.label}>
                    <dt className="sr-only">{f.label}</dt>
                    <dd>
                      <span className="numeral block text-3xl font-semibold text-navy-800">
                        <Counter value={f.value} pad={2} />
                      </span>
                      <span className="mt-2.5 block text-xs leading-snug text-ink-muted">
                        {f.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
              <div className="space-y-6 text-[1.0625rem] leading-[1.8] text-ink-muted">
                {groupProfile.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 02 — Chairman */}
      <Section className="bg-mist">
        <Container>
          <Message
            data={chairmanMessage}
            image="/images/sectors/new-energy.jpg"
            imageAlt="Hengchen Group clean energy operations"
          />
        </Container>
      </Section>

      {/* 03 — General Manager */}
      <Section className="bg-white">
        <Container>
          <Message
            data={managerMessage}
            image="/images/sectors/cosmetics.jpg"
            imageAlt="Hengchen Group production workshop"
            reverse
          />
        </Container>
      </Section>

      {/* 04 — Two strategic segments */}
      <Section className="bg-navy-900">
        <Container>
          <SectionHeading
            tone="light"
            eyebrow={businessSegments.eyebrow}
            title={businessSegments.title}
          />

          <RevealGroup className="mt-14 grid gap-6 lg:grid-cols-2">
            {businessSegments.segments.map((seg) => (
              <RevealItem
                key={seg.index}
                className="group/seg relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-sm bg-navy-950"
              >
                <Image
                  src={seg.image}
                  alt={seg.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover opacity-45 transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover/seg:scale-105"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/20"
                />
                <div className="relative p-8 sm:p-10">
                  <span className="numeral text-[0.6875rem] text-gold-400">{seg.index}</span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                    {seg.name}
                  </h3>
                  <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-white/65">
                    {seg.description}
                  </p>
                  <ul className="mt-7 flex flex-wrap gap-2.5">
                    {seg.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-white/18 px-3.5 py-1.5 text-xs text-white/75"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* 05 — Timeline */}
      <Section className="bg-white">
        <Container>
          <SectionHeading eyebrow={timeline.eyebrow} title={timeline.title} />

          <RevealGroup as="ol" className="mt-16 grid gap-px bg-hairline sm:grid-cols-2 lg:grid-cols-4">
            {timeline.milestones.map((m, i) => (
              <RevealItem
                as="li"
                key={m.stage}
                className="group/ms relative bg-white p-7 transition-colors duration-500 hover:bg-mist sm:p-8"
              >
                <span
                  aria-hidden
                  className="absolute left-0 top-0 h-0.5 w-full origin-left scale-x-0 bg-gold-500 transition-transform duration-600 ease-[var(--ease-out-expo)] group-hover/ms:scale-x-100"
                />
                <span className="numeral text-[0.6875rem] text-gold-700">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="eyebrow mt-5 text-steel-600">{m.stage}</p>
                <h3 className="mt-4 text-lg font-semibold leading-snug text-navy-800">
                  {m.title}
                </h3>
                <p className="mt-3.5 text-sm leading-relaxed text-ink-muted">
                  {m.description}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* 06 — Culture */}
      <Section className="bg-mist">
        <Container>
          <SectionHeading eyebrow={culture.eyebrow} title={culture.title} />

          <RevealGroup className="mt-14 grid gap-px overflow-hidden rounded-sm border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-3">
            {culture.values.map((v) => (
              <RevealItem key={v.name} className="bg-white p-7 sm:p-8">
                <h3 className="text-[1.0625rem] font-semibold text-navy-800">{v.name}</h3>
                <span aria-hidden className="mt-4 block h-px w-10 bg-gold-500" />
                <p className="mt-5 text-sm leading-[1.75] text-ink-muted">{v.description}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* 07 — Organization */}
      <Section className="bg-white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <Eyebrow>{organization.eyebrow}</Eyebrow>
              <h2 className="display-sm mt-6">{organization.title}</h2>
              <p className="mt-7 text-[1.0625rem] leading-relaxed text-ink-muted">
                {organization.description}
              </p>
            </Reveal>

            <RevealGroup
              as="ol"
              className="grid gap-px bg-hairline sm:grid-cols-2 lg:col-span-6 lg:col-start-7"
            >
              {organization.centers.map((c) => (
                <RevealItem
                  as="li"
                  key={c.index}
                  className="group/ctr flex items-start gap-5 bg-white p-6 transition-colors duration-400 hover:bg-mist"
                >
                  <span className="numeral pt-0.5 text-[0.6875rem] text-gold-700">
                    {c.index}
                  </span>
                  <span className="text-[0.9375rem] font-medium leading-snug text-navy-800">
                    {c.name}
                  </span>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </Container>
      </Section>

      {/* 08 — Credentials */}
      <Section className="bg-navy-900">
        <Container>
          <SectionHeading
            tone="light"
            eyebrow={credentials.eyebrow}
            title={credentials.title}
          />

          <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
            {credentials.groups.map((g) => (
              <Reveal key={g.name}>
                <h3 className="eyebrow text-gold-400">{g.name}</h3>
                <ul className="mt-7 divide-y divide-white/10 border-y border-white/10">
                  {g.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-4 py-4.5 text-[0.9375rem] leading-relaxed text-white/70"
                    >
                      <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-gold-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12}>
            <div className="mt-14 flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg" variant="accent">
                <Link href="/capabilities">Production & capabilities</Link>
              </Button>
              <Button asChild size="lg" variant="outline-light">
                <Link href="/sectors">Explore five sectors</Link>
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CooperationCta image="/images/sectors/chain-catering.jpg" />
    </>
  );
}
