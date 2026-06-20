import { useState } from "react"
import type { Patient, ExceptionReason } from "@/types"
import { EXCEPTION_LABELS } from "@/types"
import { useStore } from "@/store/useStore"
import { AlertTriangle, X } from "lucide-react"

interface ExceptionModalProps {
  patient: Patient
  onClose: () => void
}

const REASONS: { value: ExceptionReason; label: string; color: string }[] = [
  { value: "no_show", label: "爽约", color: "border-rose-300 bg-rose-50 text-rose-700" },
  { value: "reschedule", label: "改期", color: "border-amber-300 bg-amber-50 text-amber-700" },
  { value: "damaged", label: "牙套破损", color: "border-orange-300 bg-orange-50 text-orange-700" },
  { value: "paused", label: "医生暂停", color: "border-stone-300 bg-stone-100 text-stone-700" },
]

export default function ExceptionModal({ patient, onClose }: ExceptionModalProps) {
  const [reason, setReason] = useState<ExceptionReason | "">("")
  const [note, setNote] = useState("")
  const addException = useStore((s) => s.addException)

  const handleSubmit = () => {
    if (!reason) return
    addException(patient.id, reason, note, "前台操作员")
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
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            异常备注
          </h2>
          <button onClick={onClose} className="rounded-lg p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-600">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mb-4 rounded-lg border border-stone-200 bg-stone-50 px-4 py-2.5 text-sm">
          <span className="font-medium text-stone-800">{patient.name}</span>
          <span className="mx-2 text-stone-300">|</span>
          <span className="text-stone-500">{patient.caseNo}</span>
        </div>

        <div className="mb-4">
          <label className="mb-2 block text-xs font-medium text-stone-500">选择异常原因</label>
          <div className="grid grid-cols-2 gap-2">
            {REASONS.map((r) => (
              <button
                key={r.value}
                onClick={() => setReason(r.value)}
                className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-all ${
                  reason === r.value
                    ? `${r.color} ring-2 ring-offset-1 ring-amber-400`
                    : "border-stone-200 bg-white text-stone-500 hover:border-stone-300 hover:bg-stone-50"
                }`}
              >
                {EXCEPTION_LABELS[r.value]}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-5">
          <label className="mb-1.5 block text-xs font-medium text-stone-500">补充备注</label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            placeholder="请输入详细说明..."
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
            disabled={!reason}
            className="flex-1 rounded-lg bg-amber-600 py-2.5 text-sm font-medium text-white transition-colors hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            提交异常
          </button>
        </div>
      </div>
    </div>
  )
}
