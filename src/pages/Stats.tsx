import { useStore } from "@/store/useStore"
import { EXCEPTION_LABELS } from "@/types"
import type { ExceptionReason } from "@/types"
import { Package, AlertTriangle, TrendingUp, User } from "lucide-react"

const reasonColors: Record<ExceptionReason, string> = {
  no_show: "#f43f5e",
  reschedule: "#f59e0b",
  damaged: "#f97316",
  paused: "#78716c",
}

export default function Stats() {
  const { patients, distributions, exceptions } = useStore()

  const todayCount = patients.filter((p) => p.status === "distributed").length
  const totalPatients = patients.length
  const completionRate = totalPatients > 0 ? Math.round((todayCount / totalPatients) * 100) : 0

  const exceptionStats = Object.entries(EXCEPTION_LABELS).map(([key, label]) => ({
    reason: key as ExceptionReason,
    label,
    count: exceptions.filter((e) => e.reason === key).length,
    color: reasonColors[key as ExceptionReason],
  }))

  const totalExceptions = exceptionStats.reduce((sum, s) => sum + s.count, 0)

  const doctorStats = Array.from(new Set(patients.map((p) => p.doctor))).map((doctor) => {
    const docPatients = patients.filter((p) => p.doctor === doctor)
    const distributed = docPatients.filter((p) => p.status === "distributed").length
    return {
      doctor,
      total: docPatients.length,
      distributed,
      rate: docPatients.length > 0 ? Math.round((distributed / docPatients.length) * 100) : 0,
    }
  })

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-stone-800">数据统计</h2>
        <p className="mt-0.5 text-sm text-stone-400">查看发放概况和异常分布</p>
      </div>

      <div className="mb-6 grid grid-cols-4 gap-4">
        <div className="rounded-xl border border-stone-200 bg-white p-5">
          <div className="mb-1 flex items-center gap-2 text-xs text-stone-400">
            <Package className="h-3.5 w-3.5" />
            今日应发
          </div>
          <p className="text-3xl font-bold text-stone-800" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            {totalPatients}
          </p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
          <div className="mb-1 flex items-center gap-2 text-xs text-emerald-600">
            <TrendingUp className="h-3.5 w-3.5" />
            已发放
          </div>
          <p className="text-3xl font-bold text-emerald-700" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            {todayCount}
          </p>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
          <div className="mb-1 flex items-center gap-2 text-xs text-amber-600">
            <AlertTriangle className="h-3.5 w-3.5" />
            异常数
          </div>
          <p className="text-3xl font-bold text-amber-700" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            {exceptions.length}
          </p>
        </div>
        <div className="rounded-xl border border-teal-200 bg-teal-50 p-5">
          <div className="mb-1 flex items-center gap-2 text-xs text-teal-600">
            <Package className="h-3.5 w-3.5" />
            完成率
          </div>
          <p className="text-3xl font-bold text-teal-700" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            {completionRate}%
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="rounded-xl border border-stone-200 bg-white p-5">
          <h3 className="mb-4 text-sm font-semibold text-stone-700">异常原因分布</h3>

          <div className="flex items-center gap-8">
            <div className="relative h-36 w-36 shrink-0">
              <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
                {exceptionStats.reduce<{
                  elements: React.ReactNode[]
                  offset: number
                }>(
                  (acc, stat) => {
                    const pct = totalExceptions > 0 ? (stat.count / totalExceptions) * 100 : 0
                    const dashArray = `${pct} ${100 - pct}`
                    const el = (
                      <circle
                        key={stat.reason}
                        cx="18"
                        cy="18"
                        r="15.91549"
                        fill="none"
                        stroke={stat.color}
                        strokeWidth="3.5"
                        strokeDasharray={dashArray}
                        strokeDashoffset={-acc.offset}
                        strokeLinecap="round"
                      />
                    )
                    return { elements: [...acc.elements, el], offset: acc.offset + pct }
                  },
                  { elements: [], offset: 0 }
                ).elements}
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-xl font-bold text-stone-800" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    {totalExceptions}
                  </p>
                  <p className="text-[10px] text-stone-400">异常总计</p>
                </div>
              </div>
            </div>

            <div className="flex-1 space-y-3">
              {exceptionStats.map((stat) => (
                <div key={stat.reason} className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: stat.color }}
                  />
                  <span className="text-xs text-stone-600">{stat.label}</span>
                  <span className="ml-auto text-xs font-semibold text-stone-800" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    {stat.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-stone-200 bg-white p-5">
          <h3 className="mb-4 text-sm font-semibold text-stone-700">医生发放进度</h3>
          <div className="space-y-4">
            {doctorStats.map((ds) => (
              <div key={ds.doctor}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-stone-700">
                    <User className="h-3.5 w-3.5 text-stone-400" />
                    {ds.doctor}医生
                  </span>
                  <span className="text-xs text-stone-500">
                    <span className="font-semibold text-stone-800" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      {ds.distributed}
                    </span>
                    /{ds.total}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-stone-100">
                  <div
                    className="h-full rounded-full bg-teal-500 transition-all duration-500"
                    style={{ width: `${ds.rate}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-stone-200 bg-white p-5">
        <h3 className="mb-4 text-sm font-semibold text-stone-700">近期发放记录</h3>
        <div className="overflow-hidden rounded-lg border border-stone-200">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50">
                <th className="px-4 py-2.5 text-left text-xs font-medium text-stone-500">患者</th>
                <th className="px-4 py-2.5 text-left text-xs font-medium text-stone-500">病例号</th>
                <th className="px-4 py-2.5 text-left text-xs font-medium text-stone-500">副数</th>
                <th className="px-4 py-2.5 text-left text-xs font-medium text-stone-500">批次号</th>
                <th className="px-4 py-2.5 text-left text-xs font-medium text-stone-500">发放时间</th>
                <th className="px-4 py-2.5 text-left text-xs font-medium text-stone-500">操作人</th>
              </tr>
            </thead>
            <tbody>
              {distributions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-stone-400">
                    暂无发放记录
                  </td>
                </tr>
              ) : (
                distributions.map((d) => {
                  const patient = patients.find((p) => p.id === d.patientId)
                  return (
                    <tr key={d.id} className="border-b border-stone-100 last:border-0">
                      <td className="px-4 py-2.5 font-medium text-stone-800">{patient?.name || "-"}</td>
                      <td className="px-4 py-2.5 text-stone-500">{patient?.caseNo || d.patientId}</td>
                      <td className="px-4 py-2.5">
                        <span className="font-mono text-xs font-semibold text-teal-700">
                          第{d.alignerNo}副
                        </span>
                      </td>
                      <td className="px-4 py-2.5 font-mono text-xs text-stone-500">{d.batchCode}</td>
                      <td className="px-4 py-2.5 text-stone-500">{d.distributedAt}</td>
                      <td className="px-4 py-2.5 text-stone-500">{d.distributedBy}</td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
