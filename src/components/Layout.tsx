import { NavLink, Outlet } from "react-router-dom"
import { ClipboardCheck, PhoneForwarded, BarChart3, SmilePlus } from "lucide-react"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { to: "/", label: "患者发放", icon: ClipboardCheck },
  { to: "/followup", label: "异常跟进", icon: PhoneForwarded },
  { to: "/stats", label: "数据统计", icon: BarChart3 },
]

export default function Layout() {
  return (
    <div className="flex h-screen bg-stone-50">
      <aside className="flex w-60 flex-col border-r border-stone-200 bg-white">
        <div className="flex items-center gap-3 border-b border-stone-200 px-5 py-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-700">
            <SmilePlus className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-stone-800">矫治器发放台</h1>
            <p className="text-[11px] text-stone-400">口腔诊所工作台</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-teal-50 text-teal-700"
                    : "text-stone-500 hover:bg-stone-50 hover:text-stone-700"
                )
              }
            >
              <item.icon className="h-[18px] w-[18px]" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-stone-200 px-5 py-4">
          <p className="text-xs text-stone-400">
            {new Date().toLocaleDateString("zh-CN", {
              year: "numeric",
              month: "long",
              day: "numeric",
              weekday: "long",
            })}
          </p>
        </div>
      </aside>

      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}
