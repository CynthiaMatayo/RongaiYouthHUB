import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "glass";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
          // Variants
          {
            "bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-900/10 hover:shadow-emerald-500/20":
              variant === "primary",
            "bg-zinc-800 hover:bg-zinc-700 text-zinc-100 dark:bg-zinc-200 dark:hover:bg-zinc-100 dark:text-zinc-900":
              variant === "secondary",
            "border-2 border-zinc-200 dark:border-zinc-850 hover:bg-zinc-50 dark:hover:bg-zinc-900 text-zinc-800 dark:text-zinc-200":
              variant === "outline",
            "hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300":
              variant === "ghost",
            "bg-rose-600 hover:bg-rose-500 text-white":
              variant === "danger",
            "bg-white/10 dark:bg-black/20 hover:bg-white/20 dark:hover:bg-black/30 text-zinc-800 dark:text-zinc-200 backdrop-blur-md border border-white/20 dark:border-white/10":
              variant === "glass",
          },
          // Sizes
          {
            "h-10 px-4 text-sm min-w-[44px] min-h-[44px]": size === "sm", // ensures min touch target size
            "h-12 px-6 text-base min-w-[48px] min-h-[48px]": size === "md",
            "h-14 px-8 text-lg min-w-[56px] min-h-[56px]": size === "lg",
          },
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
