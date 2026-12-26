import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ContactForm } from "@/components/forms/contact-form";
import { FacebookIcon, InstagramIcon } from "@/components/ui/social-icons";
import { businessScope, contactIntro } from "@/data/contact";
import { company } from "@/data/company";
import { getProduct } from "@/data/products";

export const metadata: Metadata = {
  title: "Contact",
  description: contactIntro.description,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact — HC Group",
    description: contactIntro.description,
    url: "/contact",
    images: [{ url: "/images/facilities/industrial-park.jpg", width: 1200, height: 900, alt: "Hengchen Group headquarters district in Dhaka" }],
  },
};

const MAP_QUERY = encodeURIComponent(company.contact.address);

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: `Contact ${company.name}`,
  mainEntity: {
    "@type": "Organization",
    name: company.name,
    email: company.contact.email,
    telephone: company.contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ventura Mall",
      addressLocality: "Gulshan-2, Dhaka",
      addressCountry: "BD",
    },
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const { product: productSlug } = await searchParams;
  const product = productSlug ? getProduct(productSlug) : undefined;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />

      <PageHero
        eyebrow={contactIntro.eyebrow}
        title={contactIntro.title}
        description={contactIntro.description}
        image="/images/facilities/industrial-park.jpg"
        imageAlt="Hengchen Group headquarters district in Dhaka"
        crumbs={[{ label: "Contact" }]}
      />

      <Section className="bg-white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Details */}
            <Reveal className="lg:col-span-4">
              <Eyebrow>Headquarters</Eyebrow>

              <ul className="mt-8 space-y-7">
                <li className="flex items-start gap-4">
                  <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-steel-600" />
                  <div>
                    <p className="eyebrow text-ink-faint">Address</p>
                    <address className="mt-2 not-italic leading-relaxed text-[0.9375rem] text-navy-800">
                      {company.contact.address}
                    </address>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-steel-600" />
                  <div>
                    <p className="eyebrow text-ink-faint">Email</p>
                    <a
                      href={`mailto:${company.contact.email}`}
                      className="mt-1 inline-block py-1.5 text-[0.9375rem] text-navy-800 link-underline"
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
                      className="mt-1 inline-block py-1.5 text-[0.9375rem] text-navy-800 link-underline"
                    >
                      {company.contact.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Clock aria-hidden className="mt-0.5 size-4 shrink-0 text-steel-600" />
                  <div>
                    <p className="eyebrow text-ink-faint">Office hours</p>
                    <p className="mt-2 text-[0.9375rem] text-navy-800">
                      {company.contact.officeHours}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-10 border-t border-hairline pt-8">
                <p className="eyebrow text-steel-600">Business scope</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {businessScope.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-hairline px-3.5 py-1.5 text-xs text-ink-muted"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 flex items-center gap-3 border-t border-hairline pt-8">
                <a
                  href={company.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Hengchen Group on Facebook"
                  className="flex size-11 items-center justify-center rounded-sm border border-hairline text-navy-800 transition-colors duration-300 hover:border-navy-800 hover:bg-navy-800 hover:text-white"
                >
                  <FacebookIcon className="size-4" />
                </a>
                <a
                  href={company.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Hengchen Group on Instagram"
                  className="flex size-11 items-center justify-center rounded-sm border border-hairline text-navy-800 transition-colors duration-300 hover:border-navy-800 hover:bg-navy-800 hover:text-white"
                >
                  <InstagramIcon className="size-4" />
                </a>
              </div>
            </Reveal>

            {/* Form */}
            <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
              <div className="rounded-sm border border-hairline bg-mist p-7 sm:p-10">
                <h2 className="display-sm">Send us a message</h2>
                <p className="mt-4 text-[0.9375rem] text-ink-muted">
                  {product
                    ? `Your enquiry about ${product.name} will reach the Group directly.`
                    : "Complete the form and the Group will respond directly."}
                </p>

                <div className="mt-9">
                  <Suspense fallback={<div className="h-96 animate-pulse rounded-sm bg-white/60" />}>
                    <ContactForm
                      defaultSubject={product ? `Enquiry: ${product.name}` : undefined}
                    />
                  </Suspense>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Map */}
      <section aria-labelledby="find-us" className="bg-mist pb-20 lg:pb-28">
        <Container>
          <Reveal>
            <h2 id="find-us" className="display-sm pt-4">
              Find us
            </h2>
            <p className="mt-4 text-[0.9375rem] text-ink-muted">
              {company.contact.address}
            </p>

            <div className="mt-9 overflow-hidden rounded-sm border border-hairline bg-white">
              <iframe
                title={`Map showing ${company.contact.address}`}
                src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[22rem] w-full border-0 sm:h-[26rem] lg:h-[30rem]"
              />
            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 py-1.5 text-sm font-medium text-navy-800 link-underline"
            >
              Open in Google Maps
            </a>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
