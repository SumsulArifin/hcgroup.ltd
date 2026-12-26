import { CheckCircle2, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

export function FormStatus({
  status,
  title,
  description,
  className,
}: {
  status: "success" | "error";
  title: string;
  description: string;
  className?: string;
}) {
  const ok = status === "success";
  const Icon = ok ? CheckCircle2 : AlertTriangle;
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex items-start gap-3.5 rounded-sm border p-5",
        ok ? "border-leaf-200 bg-leaf-50" : "border-red-200 bg-red-50",
        className,
      )}
    >
      <Icon
        aria-hidden
        className={cn("mt-0.5 size-5 shrink-0", ok ? "text-leaf-600" : "text-red-600")}
      />
      <div className="space-y-1">
        <p
          className={cn(
            "text-sm font-semibold",
            ok ? "text-leaf-800" : "text-red-800",
          )}
        >
          {title}
        </p>
        <p className={cn("text-sm leading-relaxed", ok ? "text-leaf-700" : "text-red-700")}>
          {description}
        </p>
      </div>
    </div>
  );
}
