import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

export function ProductCard({
  product,
  index,
  priority = false,
  className,
}: {
  product: Product;
  index?: number;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className={cn(
        "group/pc flex h-full flex-col overflow-hidden rounded-sm border border-hairline bg-white transition-[border-color,box-shadow,transform] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-navy-200 hover:shadow-[0_28px_60px_-28px_rgba(16,44,70,0.32)]",
        className,
      )}
    >
      <div className="relative aspect-4/3 overflow-hidden bg-mist">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover/pc:scale-[1.06]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1 text-[0.625rem] font-medium uppercase tracking-[0.1em] text-navy-800 backdrop-blur-sm">
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        {index != null && (
          <span className="numeral text-[0.6875rem] text-ink-faint">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}

        <h3 className="mt-3 text-[1.0625rem] font-semibold leading-snug text-navy-800 transition-colors duration-300 group-hover/pc:text-steel-600">
          {product.name}
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">
          {product.tagline}
        </p>

        <span className="mt-6 inline-flex items-center gap-2 text-[0.8125rem] font-medium text-navy-800">
          View product
          <ArrowUpRight
            aria-hidden
            className="size-3.5 text-gold-700 transition-transform duration-400 ease-[var(--ease-out-expo)] group-hover/pc:translate-x-0.5 group-hover/pc:-translate-y-0.5"
          />
        </span>
      </div>
    </Link>
  );
}
