import { useState } from "react"
import type { ExceptionRecord, FollowUpStatus } from "@/types"
import { useStore } from "@/store/useStore"
import FollowUpCard from "@/components/FollowUpCard"
import FollowUpModal from "@/components/FollowUpModal"
import { PhoneForwarded } from "lucide-react"

const FILTER_OPTIONS: { value: FollowUpStatus | "all"; label: string }[] = [
  { value: "all", label: "全部" },
  { value: "pending", label: "待跟进" },
  { value: "contacted", label: "已联系" },
  { value: "rescheduled", label: "已改期" },
  { value: "resolved", label: "已解决" },
]

export default function FollowUp() {
  const { followUpFilter, setFollowUpFilter, filteredExceptions, patients } = useStore()
  const [activeException, setActiveException] = useState<ExceptionRecord | null>(null)

  const exceptions = filteredExceptions()

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-stone-800">异常跟进</h2>
        <p className="mt-0.5 text-sm text-stone-400">
          追踪异常患者，记录回访结果
        </p>
      </div>

      <div className="mb-5 flex items-center gap-1 rounded-xl border border-stone-200 bg-white p-1.5">
        {FILTER_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setFollowUpFilter(opt.value)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              followUpFilter === opt.value
                ? "bg-teal-700 text-white"
                : "text-stone-500 hover:bg-stone-50 hover:text-stone-700"
            }`}
          >
            {opt.label}
            {opt.value !== "all" && (
              <span className="ml-1.5 text-xs opacity-70">
                {exceptions.filter((e) => e.followUpStatus === opt.value).length}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {exceptions.map((ex) => {
          const patient = patients.find((p) => p.id === ex.patientId)
          return (
            <FollowUpCard
              key={ex.id}
              exception={ex}
              patient={patient}
              onAction={setActiveException}
            />
          )
        })}
      </div>

      {exceptions.length === 0 && (
        <div className="mt-16 flex flex-col items-center text-stone-400">
          <PhoneForwarded className="mb-3 h-12 w-12" />
          <p className="text-sm">暂无异常跟进记录</p>
        </div>
      )}

      {activeException && (
        <FollowUpModal exception={activeException} onClose={() => setActiveException(null)} />
      )}
    </div>
  )
}
