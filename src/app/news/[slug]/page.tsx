import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { NewsCard } from "@/components/cards/news-card";
import { CooperationCta } from "@/components/sections/cooperation-cta";
import { articles, formatDate, getArticle } from "@/data/news";
import { company } from "@/data/company";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Article not found" };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/news/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url: `/news/${article.slug}`,
      publishedTime: article.date,
      images: [{ url: article.image, alt: article.imageAlt }],
    },
  };
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const more = articles.filter((a) => a.slug !== slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    image: `${company.siteUrl}${article.image}`,
    articleSection: article.category,
    publisher: {
      "@type": "Organization",
      name: company.name,
      logo: { "@type": "ImageObject", url: `${company.siteUrl}/logos/hc-group-logo.jpg` },
    },
    mainEntityOfPage: `${company.siteUrl}/news/${article.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <article>
        <section className="bg-mist pt-32 sm:pt-36 lg:pt-40">
          <Container>
            <nav aria-label="Breadcrumb" className="mb-10">
              <Link
                href="/news"
                className="-ml-1 inline-flex items-center gap-2 px-1 py-2 text-sm text-ink-muted transition-colors hover:text-navy-800"
              >
                <ArrowLeft aria-hidden className="size-4" />
                Back to the information centre
              </Link>
            </nav>

            <Reveal className="max-w-3xl pb-14">
              <div className="flex flex-wrap items-center gap-3">
                <time dateTime={article.date} className="numeral text-xs text-ink-faint">
                  {formatDate(article.date)}
                </time>
                <span aria-hidden className="h-3 w-px bg-hairline" />
                <span className="text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-steel-600">
                  {article.category}
                </span>
              </div>

              <h1 className="display-md mt-7">{article.title}</h1>
              <p className="mt-6 text-lg leading-relaxed text-ink-muted">{article.excerpt}</p>
            </Reveal>
          </Container>
        </section>

        <div className="relative -mb-px bg-gradient-to-b from-mist to-white">
          <Container>
            <Reveal>
              <div className="relative aspect-16/9 overflow-hidden rounded-sm bg-navy-900">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1280px) 80rem, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </Container>
        </div>

        <Section className="bg-white">
          <Container>
            <Reveal className="mx-auto max-w-3xl">
              <div className="space-y-6 text-[1.0625rem] leading-[1.85] text-ink-muted">
                {article.body.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>

              <div className="mt-12 flex flex-col gap-4 border-t border-hairline pt-10 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-ink-faint">
                  Published {formatDate(article.date)} · {company.shortName}
                </p>
                <Button asChild variant="outline" size="md">
                  <Link href="/news">All news</Link>
                </Button>
              </div>
            </Reveal>
          </Container>
        </Section>
      </article>

      {more.length > 0 && (
        <Section tight className="bg-mist">
          <Container>
            <Reveal>
              <Eyebrow>More from the Group</Eyebrow>
            </Reveal>
            <RevealGroup className="mt-10 grid gap-10 md:grid-cols-2 lg:gap-12">
              {more.map((a) => (
                <RevealItem key={a.slug}>
                  <NewsCard article={a} />
                </RevealItem>
              ))}
            </RevealGroup>
          </Container>
        </Section>
      )}

      <CooperationCta />
    </>
  );
}
