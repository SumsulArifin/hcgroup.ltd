import Image from "next/image";
import Link from "next/link";
import {
  Factory,
  Cog,
  Truck,
  FlaskConical,
  ShieldCheck,
  Boxes,
} from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem, Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Counter } from "@/components/ui/counter";
import { scaleFigures, scaleFootnote } from "@/data/company";

const PILLARS = [
  {
    icon: Factory,
    title: "Standardized industrial parks",
    description:
      "The Group plans several standardized industrial parks within Dhaka, each with an independent quality inspection laboratory.",
  },
  {
    icon: Cog,
    title: "Automated production workshops",
    description:
      "Automated production systems replace traditional manual operations across water, food and cosmetics workshops.",
  },
  {
    icon: Boxes,
    title: "Manufacturing capacity",
    description:
      "Standard operating procedures, fixed-position management and responsibility systems ensure stable production and timely delivery.",
  },
  {
    icon: Truck,
    title: "Supply chain management",
    description:
      "Upstream procurement, central warehousing and a distribution fleet covering Dhaka and surrounding regions.",
  },
  {
    icon: FlaskConical,
    title: "Research and development",
    description:
      "Independent laboratories support product innovation across new energy, food and beverage, and beauty and skincare.",
  },
  {
    icon: ShieldCheck,
    title: "Quality control and inspection",
    description:
      "All new products undergo compliance inspections and official certifications, including BSTI approval, before market release.",
  },
] as const;

export function CapabilitiesOverview() {
  return (
    <Section className="relative isolate overflow-hidden bg-navy-900">
      <Image
        src="/images/sectors/cosmetics.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-12"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900/92 to-navy-950"
      />

      <Container className="relative">
        <SectionHeading
          tone="light"
          eyebrow="Production & capabilities"
          title="From raw material to store shelf, under one system"
          description="Standardized production sites, automated workshops, a localized one-stop supply chain and independent laboratories — every stage inspected and certified before release."
          action={
            <Button asChild variant="outline-light" size="md">
              <Link href="/capabilities">View capabilities</Link>
            </Button>
          }
        />

        {/* Pillars */}
        <RevealGroup className="mt-16 grid gap-px overflow-hidden rounded-sm border border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, description }) => (
            <RevealItem
              key={title}
              className="group/p bg-navy-900 p-7 transition-colors duration-500 hover:bg-navy-800 sm:p-8"
            >
              <Icon
                aria-hidden
                className="size-6 text-gold-400 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/p:scale-110"
                strokeWidth={1.4}
              />
              <h3 className="mt-6 text-[1.0625rem] font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{description}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Figures */}
        <Reveal delay={0.1} className="mt-16">
          <p className="eyebrow text-gold-400">The group in figures</p>
          <h3 className="display-sm mt-5 text-white">Scale built on our own plants</h3>
        </Reveal>

        <RevealGroup className="mt-10 grid grid-cols-2 gap-8 border-t border-white/12 pt-10 sm:gap-10 lg:grid-cols-4">
          {scaleFigures.map((f) => (
            <RevealItem key={f.label}>
              <p className="numeral text-4xl font-semibold text-white sm:text-5xl">
                <Counter value={f.value} suffix={f.suffix} />
              </p>
              <p className="mt-3.5 text-sm leading-snug text-white/55">{f.label}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.12}>
          <p className="mt-10 max-w-3xl text-sm leading-relaxed text-white/50">
            {scaleFootnote}
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}
