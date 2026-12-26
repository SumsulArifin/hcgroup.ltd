import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { SectorCard } from "@/components/cards/sector-card";
import { sectors, sectorsIntro } from "@/data/sectors";

export function SectorsGrid() {
  const [featured, ...rest] = sectors;

  return (
    <Section className="bg-mist">
      <Container>
        <SectionHeading
          eyebrow={sectorsIntro.eyebrow}
          title={sectorsIntro.title}
          description={sectorsIntro.description}
          action={
            <Button asChild variant="outline" size="md">
              <Link href="/sectors">All sectors</Link>
            </Button>
          }
        />

        <RevealGroup className="mt-14 grid gap-5 lg:grid-cols-2 lg:gap-6">
          <RevealItem className="lg:row-span-2">
            <SectorCard sector={featured} featured />
          </RevealItem>

          <div className="grid auto-rows-fr gap-5 sm:grid-cols-2 lg:gap-6">
            {rest.map((sector) => (
              <RevealItem key={sector.slug}>
                <SectorCard sector={sector} />
              </RevealItem>
            ))}
          </div>
        </RevealGroup>
      </Container>
    </Section>
  );
}
