import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface StatCardProps {
  label: string
  value: number
  icon: ReactNode
  color: "teal" | "green" | "amber"
}

const colorMap = {
  teal: "bg-teal-50 text-teal-700 border-teal-100",
  green: "bg-emerald-50 text-emerald-700 border-emerald-100",
  amber: "bg-amber-50 text-amber-700 border-amber-100",
}

const iconBgMap = {
  teal: "bg-teal-100 text-teal-600",
  green: "bg-emerald-100 text-emerald-600",
  amber: "bg-amber-100 text-amber-600",
}

export default function StatCard({ label, value, icon, color }: StatCardProps) {
  return (
    <div className={cn("flex items-center gap-4 rounded-xl border px-5 py-4", colorMap[color])}>
      <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", iconBgMap[color])}>
        {icon}
      </div>
      <div>
        <p className="text-xs font-medium opacity-70">{label}</p>
        <p className="text-2xl font-bold leading-tight" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          {value}
        </p>
      </div>
    </div>
  )
}
