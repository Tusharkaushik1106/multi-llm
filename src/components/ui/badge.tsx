import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "outline" | "success" | "warning";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const base = "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium";
  const styles = {
    default: "bg-white text-black",
    secondary: "bg-neutral-800 text-neutral-100",
    outline: "border border-neutral-700 text-neutral-200",
    success: "bg-emerald-600/20 text-emerald-300 border border-emerald-700/40",
    warning: "bg-amber-600/20 text-amber-300 border border-amber-700/40",
  } as const;
  return <span className={cn(base, styles[variant], className)} {...props} />;
}
