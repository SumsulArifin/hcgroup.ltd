import * as React from "react";
import { cn } from "@/lib/utils";

export function Container({
  className,
  as: Comp = "div",
  ...props
}: React.HTMLAttributes<HTMLElement> & { as?: React.ElementType }) {
  return <Comp className={cn("container-hc", className)} {...props} />;
}

export function Section({
  className,
  tight,
  as: Comp = "section",
  ...props
}: React.HTMLAttributes<HTMLElement> & { tight?: boolean; as?: React.ElementType }) {
  return <Comp className={cn(tight ? "section-y-sm" : "section-y", className)} {...props} />;
}
