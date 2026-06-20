import { useState } from "react"
import type { ExceptionRecord, FollowUpStatus } from "@/types"
import { useStore } from "@/store/useStore"
import { PhoneForwarded, X } from "lucide-react"

interface FollowUpModalProps {
  exception: ExceptionRecord
  onClose: () => void
}

const STATUS_OPTIONS: { value: FollowUpStatus; label: string; color: string }[] = [
  { value: "contacted", label: "已联系", color: "border-sky-300 bg-sky-50 text-sky-700" },
  { value: "rescheduled", label: "已改期", color: "border-violet-300 bg-violet-50 text-violet-700" },
  { value: "resolved", label: "恢复发放", color: "border-emerald-300 bg-emerald-50 text-emerald-700" },
]

export default function FollowUpModal({ exception, onClose }: FollowUpModalProps) {
  const [status, setStatus] = useState<FollowUpStatus | "">("")
  const [note, setNote] = useState("")
  const updateFollowUp = useStore((s) => s.updateFollowUp)
  const resolveException = useStore((s) => s.resolveException)

  const handleSubmit = () => {
    if (!status) return
    updateFollowUp(exception.id, status, note)
    if (status === "resolved") {
      resolveException(exception.id)
    }
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={onClose}>
      <div
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-bold text-stone-800">
            <PhoneForwarded className="h-5 w-5 text-teal-600" />
            回访跟进
          </h2>
          <button onClick={onClose} className="rounded-lg p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-600">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mb-4">
          <label className="mb-2 block text-xs font-medium text-stone-500">回访结果</label>
          <div className="flex gap-2">
            {STATUS_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setStatus(opt.value)}
                className={`flex-1 rounded-lg border px-2 py-2.5 text-center text-sm font-medium transition-all ${
                  status === opt.value
                    ? `${opt.color} ring-2 ring-offset-1 ring-teal-400`
                    : "border-stone-200 bg-white text-stone-500 hover:border-stone-300 hover:bg-stone-50"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-5">
          <label className="mb-1.5 block text-xs font-medium text-stone-500">回访备注</label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            placeholder="记录回访详情..."
            className="w-full resize-none rounded-lg border border-stone-300 px-3 py-2.5 text-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 rounded-lg border border-stone-300 py-2.5 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-50"
          >
            取消
          </button>
          <button
            onClick={handleSubmit}
            disabled={!status}
            className="flex-1 rounded-lg bg-teal-700 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            确认提交
          </button>
        </div>
      </div>
    </div>
  )
}
