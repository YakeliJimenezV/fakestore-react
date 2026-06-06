import { cn } from "@/lib/utils"

export function Badge({ className, variant = "default", ...props }) {
  return (
    <span className={cn(
      "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium capitalize",
      variant === "default" && "bg-indigo-600 text-white",
      variant === "outline" && "border border-indigo-300 text-indigo-700 bg-indigo-50",
      variant === "secondary" && "bg-slate-100 text-slate-600",
      className
    )} {...props} />
  )
}