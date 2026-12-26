import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatDate, type Article } from "@/data/news";
import { cn } from "@/lib/utils";

export function NewsCard({
  article,
  layout = "stacked",
  className,
}: {
  article: Article;
  layout?: "stacked" | "row";
  className?: string;
}) {
  return (
    <article className={cn("group/n", className)}>
      <Link
        href={`/news/${article.slug}`}
        className={cn(
          "flex h-full gap-6",
          layout === "stacked" ? "flex-col" : "flex-col sm:flex-row sm:items-center sm:gap-8",
        )}
      >
        <div
          className={cn(
            "relative shrink-0 overflow-hidden rounded-sm bg-mist",
            layout === "stacked" ? "aspect-16/10 w-full" : "aspect-16/10 w-full sm:aspect-4/3 sm:w-64",
          )}
        >
          <Image
            src={article.image}
            alt={article.imageAlt}
            fill
            sizes={layout === "stacked" ? "(min-width: 1024px) 33vw, 100vw" : "(min-width: 640px) 16rem, 100vw"}
            className="object-cover transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover/n:scale-[1.05]"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex flex-wrap items-center gap-3">
            <time
              dateTime={article.date}
              className="numeral text-[0.6875rem] text-ink-faint"
            >
              {formatDate(article.date)}
            </time>
            <span aria-hidden className="h-3 w-px bg-hairline" />
            <span className="text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-steel-600">
              {article.category}
            </span>
          </div>

          <h3
            className={cn(
              "mt-4 font-display font-semibold leading-snug tracking-[-0.02em] text-navy-800 transition-colors duration-300 group-hover/n:text-steel-600",
              layout === "stacked" ? "text-lg" : "text-xl",
            )}
          >
            {article.title}
          </h3>

          <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
            {article.excerpt}
          </p>

          <span className="mt-5 inline-flex items-center gap-2 text-[0.8125rem] font-medium text-navy-800">
            Read More
            <ArrowUpRight
              aria-hidden
              className="size-3.5 text-gold-700 transition-transform duration-400 ease-[var(--ease-out-expo)] group-hover/n:translate-x-0.5 group-hover/n:-translate-y-0.5"
            />
          </span>
        </div>
      </Link>
    </article>
  );
}
