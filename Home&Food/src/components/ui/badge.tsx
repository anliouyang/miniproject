import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wider transition-colors",
  {
    variants: {
      variant: {
        // Sage bubble — recipe card tags (DESIGN "Chips & Tags")
        sage: "bg-sage-fixed/50 text-sage-on-fixed uppercase",
        outline: "border border-black/10 text-muted-foreground",
      },
    },
    defaultVariants: {
      variant: "sage",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
