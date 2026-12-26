import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function ArrowLink({
  href,
  children,
  className,
  tone = "dark",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  tone?: "dark" | "light" | "gold";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group/arrow inline-flex items-center gap-2.5 text-sm font-medium transition-colors duration-300",
        tone === "dark" && "text-navy-800 hover:text-steel-600",
        tone === "light" && "text-white hover:text-gold-300",
        tone === "gold" && "text-gold-700 hover:text-gold-700",
        className,
      )}
    >
      <span className="link-underline">{children}</span>
      <ArrowRight
        aria-hidden
        className="size-4 transition-transform duration-400 ease-[var(--ease-out-expo)] group-hover/arrow:translate-x-1.5"
      />
    </Link>
  );
}
