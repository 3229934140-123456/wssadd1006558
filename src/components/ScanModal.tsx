import { useState } from "react"
import type { Patient } from "@/types"
import { useStore } from "@/store/useStore"
import { ScanLine, Check, X, User, Hash, Calendar } from "lucide-react"

interface ScanModalProps {
  patient: Patient
  onClose: () => void
}

export default function ScanModal({ patient, onClose }: ScanModalProps) {
  const [batchInput, setBatchInput] = useState("")
  const [verified, setVerified] = useState(false)
  const [error, setError] = useState("")
  const distributePatient = useStore((s) => s.distributePatient)

  const handleVerify = () => {
    if (!batchInput.trim()) {
      setError("请输入批次号")
      return
    }
    if (batchInput.trim() !== patient.batchCode) {
      setError("批次号不匹配，请核实")
      return
    }
    setError("")
    setVerified(true)
  }

  const handleConfirm = () => {
    distributePatient(patient.id, patient.batchCode, "前台操作员")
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
            <ScanLine className="h-5 w-5 text-teal-600" />
            扫码确认发放
          </h2>
          <button onClick={onClose} className="rounded-lg p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-600">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-3 rounded-xl border border-stone-200 bg-stone-50 p-4">
          <div className="flex items-center gap-2 text-sm">
            <User className="h-4 w-4 text-stone-400" />
            <span className="text-stone-500">姓名</span>
            <span className="ml-auto font-medium text-stone-800">{patient.name}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Hash className="h-4 w-4 text-stone-400" />
            <span className="text-stone-500">病例号</span>
            <span className="ml-auto font-medium text-stone-800">{patient.caseNo}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-stone-400" />
            <span className="text-stone-500">佩戴日期</span>
            <span className="ml-auto font-medium text-stone-800">
              {patient.wearStartDate} ~ {patient.wearEndDate}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <ScanLine className="h-4 w-4 text-stone-400" />
            <span className="text-stone-500">应发批次号</span>
            <span className="ml-auto font-mono text-sm font-medium text-teal-700">{patient.batchCode}</span>
          </div>
        </div>

        {!verified ? (
          <div className="mt-4 space-y-3">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-stone-500">
                扫描或输入牙套包装批次号
              </label>
              <input
                type="text"
                value={batchInput}
                onChange={(e) => {
                  setBatchInput(e.target.value)
                  setError("")
                }}
                onKeyDown={(e) => e.key === "Enter" && handleVerify()}
                placeholder="请扫描条码或手动输入"
                autoFocus
                className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
              />
              {error && <p className="mt-1 text-xs text-rose-500">{error}</p>}
            </div>
            <button
              onClick={handleVerify}
              className="w-full rounded-lg bg-teal-700 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-800"
            >
              核对批次号
            </button>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
              <Check className="h-5 w-5" />
              核对通过，信息一致
            </div>
            <div className="flex gap-2">
              <button
                onClick={onClose}
                className="flex-1 rounded-lg border border-stone-300 py-2.5 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-50"
              >
                取消
              </button>
              <button
                onClick={handleConfirm}
                className="flex-1 rounded-lg bg-emerald-600 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-700"
              >
                确认发放
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
