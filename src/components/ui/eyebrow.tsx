import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  className,
  tone = "dark",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "dark" | "light" | "gold";
}) {
  return (
    <span
      className={cn(
        "eyebrow inline-flex items-center gap-2.5",
        tone === "dark" && "text-steel-600",
        tone === "light" && "text-white/60",
        tone === "gold" && "text-gold-500",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "h-px w-7",
          tone === "dark" && "bg-steel-600/45",
          tone === "light" && "bg-white/35",
          tone === "gold" && "bg-gold-500/50",
        )}
      />
      {children}
    </span>
  );
}
