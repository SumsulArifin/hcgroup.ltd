import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { mainNav } from "@/data/navigation";
import { company } from "@/data/company";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-screen items-center overflow-hidden bg-navy-950">
      <Image
        src="/images/facilities/industrial-park.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-25"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-950/92 to-navy-900/70"
      />

      <Container className="relative py-32">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Eyebrow tone="gold">Error 404</Eyebrow>

            <p className="numeral mt-8 text-[clamp(4rem,14vw,9rem)] font-semibold leading-none text-white/12">
              404
            </p>

            <h1 className="display-md -mt-8 text-white sm:-mt-12">
              This page could not be found
            </h1>

            <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-white/65">
              The page you are looking for may have moved, or the address may be
              incorrect. Use the links opposite, or return to the homepage.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Button asChild size="lg" variant="accent">
                <Link href="/">
                  Back to home
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform duration-400 ease-[var(--ease-out-expo)] group-hover/btn:translate-x-1"
                  />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline-light">
                <Link href="/contact">Contact the Group</Link>
              </Button>
            </div>

            <p className="mt-10 text-sm text-white/40">
              Or email{" "}
              <a
                href={`mailto:${company.contact.email}`}
                className="text-gold-400 link-underline"
              >
                {company.contact.email}
              </a>
            </p>
          </div>

          <nav aria-label="Site sections" className="lg:col-span-5 lg:col-start-8">
            <h2 className="eyebrow text-white/40">All sections</h2>
            <ul className="mt-7 divide-y divide-white/10 border-y border-white/10">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group/nf flex items-center gap-5 py-4 text-[0.9375rem] text-white/70 transition-colors duration-300 hover:text-white"
                  >
                    <span className="numeral text-[0.625rem] text-gold-500/70">
                      {item.index}
                    </span>
                    {item.label}
                    <ArrowRight
                      aria-hidden
                      className="ml-auto size-4 -translate-x-2 text-gold-400 opacity-0 transition-all duration-400 ease-[var(--ease-out-expo)] group-hover/nf:translate-x-0 group-hover/nf:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </section>
  );
}
