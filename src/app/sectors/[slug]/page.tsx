import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Container, Section } from "@/components/ui/container";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { CooperationCta } from "@/components/sections/cooperation-cta";
import { getOtherSectors, getSector, sectors } from "@/data/sectors";
import { company } from "@/data/company";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const sector = getSector(slug);
  if (!sector) return { title: "Sector not found" };

  return {
    title: sector.name,
    description: sector.short,
    alternates: { canonical: `/sectors/${sector.slug}` },
    openGraph: {
      title: `${sector.name} — HC Group`,
      description: sector.short,
      url: `/sectors/${sector.slug}`,
      images: [{ url: sector.image, alt: sector.imageAlt }],
    },
  };
}

export default async function SectorPage({ params }: Params) {
  const { slug } = await params;
  const sector = getSector(slug);
  if (!sector) notFound();

  const others = getOtherSectors(slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: sector.name,
    description: sector.short,
    provider: { "@type": "Organization", name: company.name, url: company.siteUrl },
    areaServed: "Bangladesh",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <PageHero
        eyebrow={`${sector.index} — Industrial sector`}
        title={sector.name}
        description={sector.short}
        image={sector.image}
        imageAlt={sector.imageAlt}
        crumbs={[{ label: "Sectors", href: "/sectors" }, { label: sector.name }]}
      />

      <Section className="bg-white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <Eyebrow>Overview</Eyebrow>
              <div className="mt-7 space-y-6 text-[1.0625rem] leading-[1.8] text-ink-muted">
                {sector.body.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
                <Button asChild size="lg">
                  <Link href="/contact">Enquire about this sector</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/capabilities">Production & capabilities</Link>
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.1} from="right" className="lg:col-span-4 lg:col-start-9">
              <div className="rounded-sm border border-hairline bg-mist p-7 sm:p-8">
                <h2 className="eyebrow text-steel-600">Capabilities</h2>
                <ul className="mt-6 space-y-4">
                  {sector.capabilities.map((c) => (
                    <li key={c} className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-leaf-400/15">
                        <Check aria-hidden className="size-3 text-leaf-600" strokeWidth={2.6} />
                      </span>
                      <span className="text-[0.9375rem] leading-snug text-navy-800">{c}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-hairline pt-7">
                  <p className="eyebrow text-steel-600">Talk to the Group</p>
                  <a
                    href={`mailto:${company.contact.email}`}
                    className="mt-3 inline-block py-1.5 text-sm text-navy-800 link-underline"
                  >
                    {company.contact.email}
                  </a>
                  <a
                    href={`tel:${company.contact.phoneHref}`}
                    className="inline-block py-1.5 text-sm text-navy-800 link-underline"
                  >
                    {company.contact.phone}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Other sectors */}
      <Section tight className="bg-mist">
        <Container>
          <Reveal>
            <Eyebrow>Other sectors</Eyebrow>
          </Reveal>

          <RevealGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((other) => (
              <RevealItem key={other.slug}>
                <Link
                  href={`/sectors/${other.slug}`}
                  className="group/o relative isolate flex min-h-[15rem] flex-col justify-end overflow-hidden rounded-sm bg-navy-900"
                >
                  <Image
                    src={other.image}
                    alt={other.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
                    className="object-cover transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover/o:scale-[1.07]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/93 to-navy-950/15"
                  />
                  <div className="relative p-6">
                    <span className="numeral text-[0.6875rem] text-gold-400">
                      {other.index}
                    </span>
                    <h3 className="mt-3 flex items-center gap-2 font-display text-base font-semibold text-white">
                      {other.name}
                      <ArrowUpRight
                        aria-hidden
                        className="size-3.5 text-gold-400 transition-transform duration-400 group-hover/o:translate-x-0.5 group-hover/o:-translate-y-0.5"
                      />
                    </h3>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <CooperationCta image={sector.image} />
    </>
  );
}
