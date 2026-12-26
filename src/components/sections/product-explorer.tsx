"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ProductCard } from "@/components/cards/product-card";
import { products, productCategories } from "@/data/products";
import { cn } from "@/lib/utils";

const FILTERS = ["All", ...productCategories] as const;
type Filter = (typeof FILTERS)[number];

export function ProductExplorer({
  columns = 4,
}: {
  columns?: 3 | 4;
}) {
  const [active, setActive] = React.useState<Filter>("All");
  const reduce = useReducedMotion();

  const visible = React.useMemo(
    () => (active === "All" ? products : products.filter((p) => p.category === active)),
    [active],
  );

  const counts = React.useMemo(() => {
    const map = new Map<string, number>([["All", products.length]]);
    for (const c of productCategories) {
      map.set(c, products.filter((p) => p.category === c).length);
    }
    return map;
  }, []);

  return (
    <div>
      {/* Filter rail */}
      <div
        role="tablist"
        aria-label="Filter products by category"
        className="flex flex-wrap items-center gap-2 border-b border-hairline pb-5"
      >
        {FILTERS.map((f) => {
          const selected = active === f;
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
                  layoutId="product-filter-pill"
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
                {counts.get(f)}
              </span>
            </button>
          );
        })}
      </div>

      <motion.ul
        layout={!reduce}
        className={cn(
          "mt-10 grid gap-5 sm:grid-cols-2 lg:gap-6",
          columns === 4 ? "xl:grid-cols-4 lg:grid-cols-3" : "lg:grid-cols-3",
        )}
      >
        <AnimatePresence mode="popLayout">
          {visible.map((product, i) => (
            <motion.li
              key={product.slug}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProductCard product={product} index={products.indexOf(product)} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {visible.length === 0 && (
        <p className="mt-10 text-sm text-ink-muted">
          No products in this category.
        </p>
      )}
    </div>
  );
}
