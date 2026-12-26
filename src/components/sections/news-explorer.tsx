"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { NewsCard } from "@/components/cards/news-card";
import { articles, newsCategories } from "@/data/news";
import { cn } from "@/lib/utils";

const FILTERS = ["All", ...newsCategories] as const;
type Filter = (typeof FILTERS)[number];

export function NewsExplorer() {
  const [active, setActive] = React.useState<Filter>("All");
  const reduce = useReducedMotion();

  const visible = React.useMemo(
    () => (active === "All" ? articles : articles.filter((a) => a.category === active)),
    [active],
  );

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter news by category"
        className="flex flex-wrap items-center gap-2 border-b border-hairline pb-5"
      >
        {FILTERS.map((f) => {
          const selected = active === f;
          const count =
            f === "All" ? articles.length : articles.filter((a) => a.category === f).length;
          return (
            <button
              key={f}
              role="tab"
              type="button"
              aria-selected={selected}
              onClick={() => setActive(f)}
              className={cn(
                "relative rounded-full px-4 py-2 text-[0.8125rem] font-medium transition-colors duration-300",
                selected ? "text-white" : "text-ink-muted hover:text-navy-800",
              )}
            >
              {selected && (
                <motion.span
                  layoutId="news-filter-pill"
                  aria-hidden
                  transition={
                    reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }
                  }
                  className="absolute inset-0 -z-10 rounded-full bg-navy-800"
                />
              )}
              {f}
              <span
                className={cn(
                  "numeral ml-2 text-[0.625rem]",
                  selected ? "text-white/50" : "text-ink-faint",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <motion.ul layout={!reduce} className="mt-12 divide-y divide-hairline">
        <AnimatePresence mode="popLayout">
          {visible.map((article, i) => (
            <motion.li
              key={article.slug}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.45, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="py-10 first:pt-0"
            >
              <NewsCard article={article} layout="row" />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {visible.length === 0 && (
        <p className="mt-12 text-sm text-ink-muted">
          No articles in this category yet.
        </p>
      )}
    </div>
  );
}
