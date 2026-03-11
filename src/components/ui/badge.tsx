import * as React from "react"

import { cn } from "@/lib/utils"

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outline"
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = "default", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-tight",
          variant === "default" &&
            "border-transparent bg-orange-500/10 text-orange-600 ring-1 ring-orange-500/40 dark:bg-orange-500/20 dark:text-orange-300",
          variant === "outline" &&
            "border-orange-500/30 bg-white text-orange-600 ring-0 dark:border-orange-500/60 dark:bg-transparent dark:text-orange-300",
          className,
        )}
        {...props}
      />
    )
  },
)

Badge.displayName = "Badge"

export { Badge }

