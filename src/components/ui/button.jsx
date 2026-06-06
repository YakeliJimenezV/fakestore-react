import { cn } from "@/lib/utils"

export function Button({ className, variant = "default", ...props }) {
  return (
    <button className={cn(
      "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200",
      variant === "default" && "bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95",
      variant === "outline" && "border border-slate-300 text-slate-700 hover:bg-slate-50",
      className
    )} {...props} />
  )
}