import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/company";
import { cn } from "@/lib/utils";

export function Logo({
  tone = "dark",
  className,
  compact = false,
}: {
  tone?: "dark" | "light";
  className?: string;
  compact?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn("group/logo flex shrink-0 items-center gap-3.5", className)}
    >
      <Image
        src="/logos/hc-group-logo.jpg"
        alt={compact ? `${company.name} — home` : ""}
        width={771}
        height={773}
        priority
        sizes="48px"
        className="size-11 shrink-0 rounded-sm object-cover shadow-[0_1px_3px_rgba(16,44,70,0.18)] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/logo:scale-[1.04]"
      />
      {!compact && (
        <span className="flex flex-col justify-center leading-none">
          <span
            className={cn(
              "whitespace-nowrap font-display text-[0.9375rem] font-semibold tracking-[-0.015em]",
              tone === "light" ? "text-white" : "text-navy-800",
            )}
          >
            Hengchen Group
          </span>
          <span
            className={cn(
              "eyebrow mt-1.5 hidden whitespace-nowrap text-[0.5625rem] sm:inline",
              tone === "light" ? "text-white/50" : "text-ink-faint",
            )}
          >
            A Modern Industrial Group
          </span>
        </span>
      )}
    </Link>
  );
}
