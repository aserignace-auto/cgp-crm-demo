import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        outline: "text-foreground border-border",
        success: "border-transparent bg-success/15 text-success-foreground text-emerald-700 dark:text-emerald-400",
        warning: "border-transparent bg-warning/15 text-amber-700 dark:text-amber-400",
        destructive: "border-transparent bg-destructive/15 text-red-700 dark:text-red-400",
        gold: "border-transparent bg-gold/15 text-amber-800 dark:text-amber-300",
        navy: "border-transparent bg-slate-900 text-slate-100 dark:bg-slate-100 dark:text-slate-900",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
