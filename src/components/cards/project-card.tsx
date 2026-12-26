import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  className,
  size = "md",
}: {
  project: Project;
  className?: string;
  size?: "md" | "lg";
}) {
  return (
    <article
      className={cn(
        "group/pj relative isolate flex flex-col justify-end overflow-hidden rounded-sm bg-navy-900",
        size === "lg" ? "min-h-[24rem] lg:min-h-[28rem]" : "min-h-[19rem]",
        className,
      )}
    >
      <Image
        src={project.image}
        alt={project.imageAlt}
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover/pj:scale-[1.06]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/40 to-transparent"
      />

      <div className="relative p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <span className="numeral text-[0.6875rem] text-gold-400">{project.index}</span>
          <ArrowUpRight
            aria-hidden
            className="size-4 text-white/40 transition-all duration-400 ease-[var(--ease-out-expo)] group-hover/pj:translate-x-0.5 group-hover/pj:-translate-y-0.5 group-hover/pj:text-gold-400"
          />
        </div>

        <h3
          className={cn(
            "mt-4 font-display font-semibold tracking-[-0.02em] text-white",
            size === "lg" ? "text-2xl" : "text-lg",
          )}
        >
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-white/65">
          {project.description}
        </p>
      </div>
    </article>
  );
}
