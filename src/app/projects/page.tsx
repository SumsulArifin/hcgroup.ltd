import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ProjectCard } from "@/components/cards/project-card";
import { CooperationCta } from "@/components/sections/cooperation-cta";
import {
  partnerTypes,
  projectHighlights,
  projectNote,
  projects,
  projectsIntro,
} from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: projectsIntro.body[0],
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects — HC Group",
    description: projectsIntro.body[0],
    url: "/projects",
    images: [{ url: "/images/facilities/industrial-park.jpg", width: 1200, height: 900, alt: "Hengchen Group industrial park production base" }],
  },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow={projectsIntro.eyebrow}
        title={projectsIntro.title}
        description={projectsIntro.body[0]}
        image="/images/facilities/industrial-park.jpg"
        imageAlt="Hengchen Group industrial park production base"
        crumbs={[{ label: "Projects" }]}
      />

      {/* Intro + highlights */}
      <Section className="bg-white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <Eyebrow>Overview</Eyebrow>
              <div className="mt-7 space-y-6 text-[1.0625rem] leading-[1.8] text-ink-muted">
                {projectsIntro.body.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
            </Reveal>

            <RevealGroup
              as="ol"
              className="grid gap-px bg-hairline sm:grid-cols-2 lg:col-span-5 lg:col-start-8"
            >
              {projectHighlights.map((h) => (
                <RevealItem
                  as="li"
                  key={h.index}
                  className="group/hl bg-white p-6 transition-colors duration-500 hover:bg-mist"
                >
                  <span className="numeral text-[0.6875rem] text-gold-700">{h.index}</span>
                  <p className="mt-4 text-[0.9375rem] font-medium leading-snug text-navy-800">
                    {h.title}
                  </p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </Container>
      </Section>

      {/* Project grid */}
      <Section className="bg-mist">
        <Container>
          <SectionHeading
            eyebrow="Production bases"
            title="Projects across the Group"
            description="Standardized factory buildings, complete environmental protection facilities and highly automated production lines."
          />

          <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {projects.map((project) => (
              <RevealItem key={project.slug}>
                <ProjectCard project={project} />
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.1}>
            <div className="mt-12 flex items-start gap-4 rounded-sm border border-hairline bg-white p-6 sm:items-center sm:p-7">
              <ShieldCheck
                aria-hidden
                className="size-5 shrink-0 text-leaf-500"
                strokeWidth={1.6}
              />
              <p className="text-[0.9375rem] leading-relaxed text-navy-800">{projectNote}</p>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Partners */}
      <Section className="bg-navy-900">
        <Container>
          <SectionHeading
            tone="light"
            eyebrow="Partners"
            title="Who we work with"
            description="Stable and reliable cooperation for upstream and downstream partners."
          />

          <RevealGroup
            as="ol"
            className="mt-14 grid gap-px overflow-hidden rounded-sm border border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-4"
          >
            {partnerTypes.map((p, i) => (
              <RevealItem
                as="li"
                key={p}
                className="bg-navy-900 p-7 transition-colors duration-500 hover:bg-navy-800 sm:p-8"
              >
                <span className="numeral text-[0.6875rem] text-gold-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-5 text-[1.0625rem] font-medium leading-snug text-white">
                  {p}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <CooperationCta image="/images/sectors/new-energy.jpg" />
    </>
  );
}
