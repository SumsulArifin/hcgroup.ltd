import Image from "next/image";
import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { groupProfile } from "@/data/about";
import { ArrowRight } from "lucide-react";

export function Introduction() {
  return (
    <Section id="introduction" className="bg-white">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Copy */}
          <div className="lg:col-span-6 xl:col-span-5">
            <Reveal>
              <Eyebrow>Group profile</Eyebrow>
              <h2 className="display-md mt-6">A Modern Industrial Group</h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 space-y-6 text-[1.0625rem] leading-[1.75] text-ink-muted">
                {groupProfile.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <Button asChild size="lg" variant="outline" className="mt-10">
                <Link href="/about">
                  Read More
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform duration-400 ease-[var(--ease-out-expo)] group-hover/btn:translate-x-1"
                  />
                </Link>
              </Button>
            </Reveal>
          </div>

          {/* Image */}
          <Reveal from="right" delay={0.12} className="lg:col-span-6 lg:col-start-7">
            <div className="relative">
              <div className="relative aspect-4/5 overflow-hidden rounded-sm sm:aspect-3/2 lg:aspect-4/5">
                <Image
                  src="/images/facilities/industrial-park.jpg"
                  alt="Hengchen Group standardized industrial park and production bases"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>

              {/* Caption plate */}
              <div className="relative z-10 -mt-px border border-hairline border-t-0 bg-mist px-6 py-6 sm:px-8 sm:py-7 lg:absolute lg:-bottom-10 lg:-left-10 lg:mt-0 lg:max-w-xs lg:border-t lg:bg-white lg:shadow-[0_24px_60px_-24px_rgba(16,44,70,0.28)]">
                <p className="eyebrow text-steel-600">Two strategic segments</p>
                <ul className="mt-5 space-y-3.5">
                  {[
                    "Green Industry Sector",
                    "People's Livelihood Consumption Sector",
                  ].map((name, i) => (
                    <li key={name} className="flex items-start gap-3.5">
                      <span className="numeral mt-0.5 text-[0.6875rem] text-gold-700">
                        0{i + 1}
                      </span>
                      <span className="text-sm font-medium leading-snug text-navy-800">
                        {name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
