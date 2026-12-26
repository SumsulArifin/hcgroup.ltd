import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { company } from "@/data/company";
import { cn } from "@/lib/utils";

export function CooperationCta({
  className,
  image = "/images/facilities/industrial-park.jpg",
}: {
  className?: string;
  image?: string;
}) {
  return (
    <section className={cn("relative isolate overflow-hidden bg-navy-950", className)}>
      <Image
        src={image}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-28"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/88 to-navy-900/60"
      />

      <Container className="relative">
        <div className="flex flex-col items-start gap-12 py-20 lg:flex-row lg:items-end lg:justify-between lg:py-28">
          <Reveal className="max-w-2xl">
            <Eyebrow tone="gold">Business cooperation</Eyebrow>
            <h2 className="display-md mt-6 text-white">
              Build Long-Term Business Partnerships with HC Group
            </h2>
            <p className="mt-6 text-[1.0625rem] leading-relaxed text-white/65">
              Stable and reliable cooperation for upstream and downstream partners —
              investment cooperation, supply chain partnership and franchise enquiries.
            </p>
          </Reveal>

          <Reveal delay={0.12} className="w-full shrink-0 lg:w-auto">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button asChild size="lg" variant="accent">
                <Link href="/cooperation">
                  Business Cooperation
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform duration-400 ease-[var(--ease-out-expo)] group-hover/btn:translate-x-1"
                  />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline-light">
                <Link href="/contact">Send an Inquiry</Link>
              </Button>
            </div>

            <p className="mt-7 text-sm text-white/45">
              Or email{" "}
              <a
                href={`mailto:${company.contact.email}`}
                className="text-gold-400 link-underline"
              >
                {company.contact.email}
              </a>{" "}
              · {company.contact.phone}
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
