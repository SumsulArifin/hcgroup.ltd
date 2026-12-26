import type { Metadata } from "next";
import Link from "next/link";
import { FileX2, Mail, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Download Centre",
  description:
    "Product catalogues, company brochures, reports and forms from Hengchen Group.",
  alternates: { canonical: "/downloads" },
};

export default function DownloadsPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Download Centre"
        description="Product catalogues, company brochures, reports and forms — free to download."
        image="/images/sectors/food-processing.jpg"
        imageAlt="Hengchen Group production base"
        crumbs={[{ label: "Download Centre" }]}
      />

      <Section className="bg-white">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-mist">
              <FileX2 aria-hidden className="size-6 text-ink-faint" strokeWidth={1.4} />
            </span>

            <h2 className="display-sm mt-8">No downloads available yet</h2>
            <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink-muted">
              No downloads are available at the moment. Please check back soon or
              contact us for materials — our team will send what you need directly.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
              <Button asChild size="lg">
                <Link href="/contact">Contact the Group</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/products">View products</Link>
              </Button>
            </div>

            <div className="mt-12 flex flex-col items-center justify-center gap-5 border-t border-hairline pt-10 text-sm sm:flex-row sm:gap-10">
              <a
                href={`mailto:${company.contact.email}`}
                className="flex items-center gap-2.5 py-1.5 text-navy-800 link-underline"
              >
                <Mail aria-hidden className="size-4 text-steel-600" />
                {company.contact.email}
              </a>
              <a
                href={`tel:${company.contact.phoneHref}`}
                className="flex items-center gap-2.5 py-1.5 text-navy-800 link-underline"
              >
                <Phone aria-hidden className="size-4 text-steel-600" />
                {company.contact.phone}
              </a>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
