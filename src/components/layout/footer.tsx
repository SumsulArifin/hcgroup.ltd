import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/ui/social-icons";
import { company } from "@/data/company";
import { footerNav } from "@/data/navigation";
import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="bg-navy-900 text-white/70">
      <Container>
        <div className="grid gap-14 py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
          {/* Identity */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4">
              <Image
                src="/logos/hc-group-logo.jpg"
                alt=""
                width={771}
                height={773}
                sizes="56px"
                className="size-13 rounded-sm object-cover"
              />
              <div className="leading-tight">
                <p className="font-display text-base font-semibold text-white">
                  {company.name}
                </p>
                <p className="eyebrow mt-2 text-white/55">{company.taglineUpper}</p>
              </div>
            </div>

            <p className="mt-7 max-w-sm text-sm leading-relaxed text-white/60">
              {company.summary}
            </p>

            <div className="mt-8 flex items-center gap-3">
              <a
                href={company.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hengchen Group on Facebook"
                className="flex size-11 items-center justify-center rounded-sm border border-white/15 transition-colors duration-300 hover:border-gold-400 hover:bg-gold-500 hover:text-navy-900"
              >
                <FacebookIcon className="size-4" />
              </a>
              <a
                href={company.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hengchen Group on Instagram"
                className="flex size-11 items-center justify-center rounded-sm border border-white/15 transition-colors duration-300 hover:border-gold-400 hover:bg-gold-500 hover:text-navy-900"
              >
                <InstagramIcon className="size-4" />
              </a>
            </div>
          </div>

          {/* Navigate */}
          <nav aria-label="Footer" className="lg:col-span-3 lg:col-start-5">
            <h2 className="eyebrow text-gold-400">Navigate</h2>
            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-1">
              {footerNav.navigate.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-1.5 text-sm text-white/60 transition-colors duration-300 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Sectors */}
          <nav aria-label="Industrial sectors" className="lg:col-span-2 lg:col-start-8">
            <h2 className="eyebrow text-gold-400">Sectors</h2>
            <ul className="mt-6 space-y-1">
              {footerNav.sectors.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-1.5 text-sm text-white/60 transition-colors duration-300 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3 lg:col-start-10">
            <h2 className="eyebrow text-gold-400">Contact</h2>
            <ul className="mt-6 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-white/35" />
                <address className="not-italic leading-relaxed text-white/60">
                  {company.contact.address}
                </address>
              </li>
              <li className="flex items-center gap-3">
                <Mail aria-hidden className="size-4 shrink-0 text-white/35" />
                <a
                  href={`mailto:${company.contact.email}`}
                  className="inline-block py-1 text-white/60 transition-colors hover:text-white"
                >
                  {company.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone aria-hidden className="size-4 shrink-0 text-white/35" />
                <a
                  href={`tel:${company.contact.phoneHref}`}
                  className="inline-block py-1 text-white/60 transition-colors hover:text-white"
                >
                  {company.contact.phone}
                </a>
              </li>
            </ul>

            <Link
              href="/contact"
              className="group/cta mt-7 inline-flex items-center gap-2 border-b border-gold-500/40 pb-1 text-sm font-medium text-gold-400 transition-colors hover:border-gold-400 hover:text-gold-300"
            >
              Contact the Group
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/55">{company.copyright}</p>
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-2 text-xs text-white/55">
            <li>
              <Link href="/sitemap.xml" className="inline-block py-1 transition-colors hover:text-white/70">
                Sitemap
              </Link>
            </li>
            <li>
              <Link href="/downloads" className="inline-block py-1 transition-colors hover:text-white/70">
                Download Centre
              </Link>
            </li>
            <li>
              <a
                href={`mailto:${company.contact.email}`}
                className="inline-block py-1 transition-colors hover:text-white/70"
              >
                Media enquiries
              </a>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
