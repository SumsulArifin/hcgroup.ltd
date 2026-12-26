import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/utils";

export type Crumb = { label: string; href?: string };

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  crumbs = [],
  children,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  image: string;
  imageAlt: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
  align?: "left" | "center";
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-45"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-br from-navy-950/92 via-navy-900/75 to-navy-800/55"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-900 to-transparent"
      />

      <Container className="relative">
        <div
          className={cn(
            "flex flex-col pb-18 pt-36 sm:pb-22 sm:pt-40 lg:pb-26 lg:pt-48",
            align === "center" && "items-center text-center",
          )}
        >
          {crumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-9">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/45">
                <li>
                  <Link
                    href="/"
                    className="inline-block py-1.5 transition-colors hover:text-white"
                  >
                    Home
                  </Link>
                </li>
                {crumbs.map((c, i) => (
                  <li key={`${c.label}-${i}`} className="flex items-center gap-1.5">
                    <ChevronRight aria-hidden className="size-3 text-white/25" />
                    {c.href ? (
                      <Link
                        href={c.href}
                        className="inline-block py-1.5 transition-colors hover:text-white"
                      >
                        {c.label}
                      </Link>
                    ) : (
                      <span className="text-white/75" aria-current="page">
                        {c.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {eyebrow && <Eyebrow tone="gold">{eyebrow}</Eyebrow>}

          <h1
            className={cn(
              "display-lg max-w-4xl text-white animate-fade-up",
              eyebrow && "mt-6",
              align === "center" && "mx-auto",
            )}
          >
            {title}
          </h1>

          {description && (
            <p
              className="mt-7 max-w-2xl text-[1.0625rem] leading-relaxed text-white/70 animate-fade-up sm:text-lg"
              style={{ animationDelay: "120ms" }}
            >
              {description}
            </p>
          )}

          {children && (
            <div className="mt-10 animate-fade-up" style={{ animationDelay: "220ms" }}>
              {children}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
