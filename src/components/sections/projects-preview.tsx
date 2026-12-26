import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/cards/project-card";
import { projects } from "@/data/projects";

export function ProjectsPreview() {
  return (
    <Section className="bg-mist">
      <Container>
        <SectionHeading
          eyebrow="Project presentation"
          title="Production bases and projects"
          description="An industrial park production base, a mineral water plant, a cosmetics production workshop, a central kitchen food processing plant, restaurant chain demonstration stores and new energy photovoltaic support projects."
          action={
            <Button asChild variant="outline" size="md">
              <Link href="/projects">All projects</Link>
            </Button>
          }
        />

        <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {projects.map((project, i) => (
            <RevealItem key={project.slug} className={i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}>
              <ProjectCard project={project} size={i === 0 ? "lg" : "md"} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
