import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { coreAdvantages } from "@/data/company";

export function WhyHcGroup() {
  return (
    <Section className="bg-mist">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Why choose HC Group"
              title="Why partners work with Hengchen"
              description="The Group's own stated competitive strengths, carried across every sector and production site."
              className="lg:flex-col lg:items-start"
            />
          </div>

          <RevealGroup
            as="ol"
            className="divide-y divide-hairline border-y border-hairline lg:col-span-7 lg:col-start-6"
          >
            {coreAdvantages.map((item) => (
              <RevealItem key={item.index} as="li">
                <div className="group/adv flex gap-6 py-7 transition-colors duration-400 sm:gap-10 sm:py-8">
                  <span className="numeral shrink-0 pt-1 text-[0.6875rem] text-gold-700 transition-colors duration-400">
                    {item.index}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[1.0625rem] font-semibold text-navy-800 transition-colors duration-400 group-hover/adv:text-steel-600 sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </Section>
  );
}
