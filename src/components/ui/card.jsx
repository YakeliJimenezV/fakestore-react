import { cn } from "@/lib/utils"

export function Card({ className, ...props }) {
  return <div className={cn("rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-300", className)} {...props} />
}
export function CardHeader({ className, ...props }) {
  return <div className={cn("flex flex-col items-center p-5", className)} {...props} />
}
export function CardTitle({ className, ...props }) {
  return <h3 className={cn("font-semibold text-sm leading-snug text-slate-800", className)} {...props} />
}
export function CardContent({ className, ...props }) {
  return <div className={cn("px-5 pb-5 pt-0", className)} {...props} />
}