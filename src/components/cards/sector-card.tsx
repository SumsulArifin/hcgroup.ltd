import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Sector } from "@/data/sectors";
import { cn } from "@/lib/utils";

export function SectorCard({
  sector,
  featured = false,
  priority = false,
}: {
  sector: Sector;
  featured?: boolean;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/sectors/${sector.slug}`}
      className={cn(
        "group/card relative isolate flex h-full flex-col overflow-hidden rounded-sm bg-navy-900 transition-shadow duration-500 hover:shadow-[0_32px_70px_-28px_rgba(16,44,70,0.55)]",
        featured ? "min-h-[26rem] lg:min-h-[32rem]" : "min-h-[20rem] lg:min-h-[23rem]",
      )}
    >
      <Image
        src={sector.image}
        alt={sector.imageAlt}
        fill
        priority={priority}
        sizes={featured ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
        className="object-cover transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover/card:scale-[1.07]"
      />

      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-navy-950/94 via-navy-950/45 to-navy-950/10 transition-opacity duration-500 group-hover/card:from-navy-950/96"
      />

      <div className="relative mt-auto flex flex-col p-6 sm:p-7">
        <span className="numeral text-[0.6875rem] text-gold-400">{sector.index}</span>

        <h3
          className={cn(
            "mt-3.5 font-display font-semibold tracking-[-0.02em] text-white",
            featured ? "text-2xl sm:text-3xl" : "text-xl",
          )}
        >
          {sector.name}
        </h3>

        <p
          className={cn(
            "mt-3 text-sm leading-relaxed text-white/65",
            featured ? "max-w-md" : "line-clamp-3",
          )}
        >
          {sector.short}
        </p>

        <span className="mt-6 inline-flex items-center gap-2 text-[0.8125rem] font-medium text-white">
          Explore More
          <ArrowUpRight
            aria-hidden
            className="size-4 text-gold-400 transition-transform duration-400 ease-[var(--ease-out-expo)] group-hover/card:translate-x-1 group-hover/card:-translate-y-1"
          />
        </span>

        <span
          aria-hidden
          className="mt-5 h-px w-full origin-left scale-x-0 bg-gold-500/70 transition-transform duration-600 ease-[var(--ease-out-expo)] group-hover/card:scale-x-100"
        />
      </div>
    </Link>
  );
}
