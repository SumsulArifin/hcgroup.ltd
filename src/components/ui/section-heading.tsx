import { cn } from "@/lib/utils";
import { Eyebrow } from "./eyebrow";
import { Reveal } from "./reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
  action,
  size = "lg",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  action?: React.ReactNode;
  size?: "md" | "lg";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between",
        align === "center" && "lg:flex-col lg:items-center",
        className,
      )}
    >
      <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
        {eyebrow && <Eyebrow tone={tone === "light" ? "gold" : "dark"}>{eyebrow}</Eyebrow>}
        <h2
          className={cn(
            size === "lg" ? "display-md" : "display-sm",
            eyebrow && "mt-5",
            tone === "light" && "text-white",
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              "mt-5 text-[1.0625rem] leading-relaxed",
              tone === "light" ? "text-white/70" : "text-ink-muted",
            )}
          >
            {description}
          </p>
        )}
      </Reveal>
      {action && (
        <Reveal delay={0.12} className="shrink-0">
          {action}
        </Reveal>
      )}
    </div>
  );
}
