import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { ProductExplorer } from "./product-explorer";
import { productsIntro } from "@/data/products";

export function ProductsShowcase() {
  return (
    <Section className="bg-white">
      <Container>
        <SectionHeading
          eyebrow={productsIntro.eyebrow}
          title={productsIntro.title}
          description={productsIntro.description}
          action={
            <Button asChild variant="outline" size="md">
              <Link href="/products">View the catalogue</Link>
            </Button>
          }
        />

        <Reveal delay={0.1} className="mt-14">
          <ProductExplorer />
        </Reveal>
      </Container>
    </Section>
  );
}
