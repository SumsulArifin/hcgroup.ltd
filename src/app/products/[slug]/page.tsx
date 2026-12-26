import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Mail, Phone } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/cards/product-card";
import { CooperationCta } from "@/components/sections/cooperation-cta";
import { getProduct, products } from "@/data/products";
import { company } from "@/data/company";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };

  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} — HC Group`,
      description: product.description,
      url: `/products/${product.slug}`,
      images: [{ url: product.image, alt: product.imageAlt }],
    },
  };
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = products.filter((p) => p.slug !== slug).slice(0, 4);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    category: product.category,
    image: `${company.siteUrl}${product.image}`,
    brand: { "@type": "Brand", name: "Hengchen" },
    manufacturer: { "@type": "Organization", name: company.name },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Product header */}
      <section className="bg-mist pt-32 sm:pt-36 lg:pt-40">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-10">
            <Link
              href="/products"
              className="-ml-1 inline-flex items-center gap-2 px-1 py-2 text-sm text-ink-muted transition-colors hover:text-navy-800"
            >
              <ArrowLeft aria-hidden className="size-4" />
              All products
            </Link>
          </nav>

          <div className="grid gap-12 pb-16 lg:grid-cols-12 lg:gap-16 lg:pb-24">
            <Reveal className="lg:col-span-6">
              <div className="relative aspect-4/3 overflow-hidden rounded-sm bg-white">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <div className="lg:col-span-6">
              <Reveal delay={0.08}>
                <Eyebrow>Product · {product.category}</Eyebrow>
                <h1 className="display-md mt-6">{product.name}</h1>
                <p className="mt-5 text-lg leading-relaxed text-ink-muted">
                  {product.tagline}
                </p>
                <p className="mt-6 text-[0.9375rem] leading-[1.8] text-ink-muted">
                  {product.description}
                </p>
              </Reveal>

              <Reveal delay={0.14}>
                <h2 className="eyebrow mt-10 text-steel-600">Key features</h2>
                <ul className="mt-5 space-y-3.5">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-leaf-400/15">
                        <Check aria-hidden className="size-3 text-leaf-600" strokeWidth={2.6} />
                      </span>
                      <span className="text-[0.9375rem] leading-snug text-navy-800">{f}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
                  <Button asChild size="lg">
                    <Link href={`/contact?product=${product.slug}`}>
                      Enquire about this product
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <Link href="/downloads">Download catalogue</Link>
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Specifications */}
      <Section className="bg-white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <Eyebrow>Specifications</Eyebrow>
              <h2 className="display-sm mt-6">Product details</h2>
              <p className="mt-6 text-[0.9375rem] leading-relaxed text-ink-muted">
                Manufactured across the Group&apos;s own production bases under
                BSTI-compliant quality control.
              </p>

              <div className="mt-8 space-y-3">
                <a
                  href={`mailto:${company.contact.email}`}
                  className="flex items-center gap-3 py-1.5 text-sm text-navy-800 transition-colors hover:text-steel-600"
                >
                  <Mail aria-hidden className="size-4 text-steel-600" />
                  {company.contact.email}
                </a>
                <a
                  href={`tel:${company.contact.phoneHref}`}
                  className="flex items-center gap-3 py-1.5 text-sm text-navy-800 transition-colors hover:text-steel-600"
                >
                  <Phone aria-hidden className="size-4 text-steel-600" />
                  {company.contact.phone}
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
              <dl className="divide-y divide-hairline border-y border-hairline">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-3 sm:gap-6 sm:py-6"
                  >
                    <dt className="text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-ink-faint">
                      {spec.label}
                    </dt>
                    <dd className="text-[0.9375rem] text-navy-800 sm:col-span-2">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Related */}
      <Section tight className="bg-mist">
        <Container>
          <Reveal>
            <Eyebrow>More from the catalogue</Eyebrow>
          </Reveal>

          <RevealGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {related.map((p) => (
              <RevealItem key={p.slug}>
                <ProductCard product={p} />
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <CooperationCta image="/images/sectors/cosmetics.jpg" />
    </>
  );
}
