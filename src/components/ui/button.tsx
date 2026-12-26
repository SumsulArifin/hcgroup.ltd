import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/btn relative inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-medium transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-[var(--ease-out-expo)] disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-navy-800 text-white hover:bg-navy-900 shadow-[0_1px_2px_rgba(16,44,70,0.2)] hover:shadow-[0_8px_24px_-8px_rgba(16,44,70,0.5)]",
        accent:
          "bg-gold-500 text-navy-900 hover:bg-gold-400 shadow-[0_1px_2px_rgba(16,44,70,0.15)] hover:shadow-[0_8px_24px_-8px_rgba(200,162,74,0.65)]",
        steel: "bg-steel-600 text-white hover:bg-steel-700",
        outline:
          "border border-navy-800/25 text-navy-800 hover:border-navy-800 hover:bg-navy-800 hover:text-white",
        "outline-light":
          "border border-white/30 text-white hover:border-white hover:bg-white hover:text-navy-800",
        ghost: "text-navy-800 hover:bg-navy-50",
        "ghost-light": "text-white/80 hover:bg-white/10 hover:text-white",
        link: "text-navy-800 underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        sm: "h-10 px-4 text-[0.8125rem]",
        md: "h-12 px-6 text-sm",
        lg: "h-14 px-8 text-[0.9375rem]",
        icon: "size-11",
      },
      shape: {
        sharp: "rounded-none",
        soft: "rounded-sm",
        pill: "rounded-full",
      },
    },
    defaultVariants: { variant: "primary", size: "md", shape: "soft" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, shape, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, shape }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };
