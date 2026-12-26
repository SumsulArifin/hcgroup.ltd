import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { NewsCard } from "@/components/cards/news-card";
import { articles } from "@/data/news";

export function NewsPreview() {
  return (
    <Section className="bg-white">
      <Container>
        <SectionHeading
          eyebrow="Information centre"
          title="Latest from the Group"
          description="Major group meetings, project start-ups, strategic cooperation agreements and daily production and store operations."
          action={
            <Button asChild variant="outline" size="md">
              <Link href="/news">All news</Link>
            </Button>
          }
        />

        <RevealGroup className="mt-14 grid gap-10 md:grid-cols-2 lg:gap-12">
          {articles.map((article) => (
            <RevealItem key={article.slug}>
              <NewsCard article={article} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
