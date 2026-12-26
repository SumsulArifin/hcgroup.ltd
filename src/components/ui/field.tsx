"use client";

import * as React from "react";
import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const baseControl =
  "w-full rounded-sm border bg-white px-4 text-[0.9375rem] text-ink transition-colors duration-200 placeholder:text-ink-faint focus:outline-none focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-mist";

const controlState = (invalid?: boolean) =>
  invalid
    ? "border-red-500/70 focus:border-red-500 focus:ring-2 focus:ring-red-500/15"
    : "border-hairline hover:border-navy-200 focus:border-steel-500 focus:ring-2 focus:ring-steel-500/15";

export function Field({
  label,
  htmlFor,
  error,
  hint,
  required,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        htmlFor={htmlFor}
        className="text-[0.8125rem] font-medium tracking-[0.01em] text-navy-800"
      >
        {label}
        {required && (
          <span className="ml-1 text-gold-700" aria-hidden>
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-ink-faint">{hint}</p>}
      {error && (
        <p
          role="alert"
          className="flex items-start gap-1.5 text-xs font-medium text-red-600"
        >
          <AlertCircle className="mt-px size-3.5 shrink-0" aria-hidden />
          {error}
        </p>
      )}
    </div>
  );
}

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }
>(({ className, invalid, ...props }, ref) => (
  <input
    ref={ref}
    aria-invalid={invalid || undefined}
    className={cn(baseControl, controlState(invalid), "h-12", className)}
    {...props}
  />
));
Input.displayName = "Input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean }
>(({ className, invalid, ...props }, ref) => (
  <textarea
    ref={ref}
    aria-invalid={invalid || undefined}
    className={cn(baseControl, controlState(invalid), "min-h-32 resize-y py-3.5 leading-relaxed", className)}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean }
>(({ className, invalid, children, ...props }, ref) => (
  <div className="relative">
    <select
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cn(
        baseControl,
        controlState(invalid),
        "h-12 cursor-pointer appearance-none pr-11",
        className,
      )}
      {...props}
    >
      {children}
    </select>
    <svg
      aria-hidden
      viewBox="0 0 12 8"
      className="pointer-events-none absolute right-4 top-1/2 size-3 -translate-y-1/2 text-ink-muted"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M1 1.5 6 6.5 11 1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
));
Select.displayName = "Select";

export function FileInput({
  id,
  fileName,
  invalid,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { fileName?: string; invalid?: boolean }) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 rounded-sm border border-dashed bg-mist/60 px-4 py-3.5 transition-colors",
        invalid ? "border-red-400" : "border-navy-200 hover:border-steel-400",
      )}
    >
      <label
        htmlFor={id}
        className="cursor-pointer rounded-sm border border-navy-800/25 bg-white px-4 py-2 text-[0.8125rem] font-medium text-navy-800 transition-colors hover:border-navy-800 hover:bg-navy-800 hover:text-white"
      >
        Choose file
      </label>
      <span className="min-w-0 flex-1 truncate text-[0.8125rem] text-ink-muted">
        {fileName || "No file selected"}
      </span>
      <input id={id} type="file" className="sr-only" aria-invalid={invalid || undefined} {...props} />
    </div>
  );
}
