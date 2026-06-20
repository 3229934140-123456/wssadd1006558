import { cn } from "@/lib/utils"
import type { Patient } from "@/types"
import { WEAR_STATUS_LABELS, EXCEPTION_LABELS } from "@/types"
import { useStore } from "@/store/useStore"
import { Package, AlertTriangle, Clock, CheckCircle2, Stethoscope } from "lucide-react"

interface PatientCardProps {
  patient: Patient
  onScan: (patient: Patient) => void
  onException: (patient: Patient) => void
}

export default function PatientCard({ patient, onScan, onException }: PatientCardProps) {
  const exceptionRecord = useStore((s) =>
    s.exceptions.find((e) => e.patientId === patient.id)
  )

  const statusConfig = {
    pending: { label: "待发放", bg: "bg-sky-50", text: "text-sky-700", border: "border-sky-200" },
    distributed: { label: "已发放", bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200" },
    exception: { label: "异常", bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" },
  }

  const wearConfig = {
    on_time: { label: WEAR_STATUS_LABELS.on_time, color: "text-emerald-600" },
    delayed: { label: WEAR_STATUS_LABELS.delayed, color: "text-amber-600" },
    unknown: { label: WEAR_STATUS_LABELS.unknown, color: "text-stone-400" },
  }

  const st = statusConfig[patient.status]
  const wt = wearConfig[patient.previousWearStatus]

  return (
    <div
      className={cn(
        "group rounded-xl border bg-white p-5 transition-all hover:shadow-md",
        patient.status === "distributed" ? "border-emerald-200" : patient.status === "exception" ? "border-amber-200" : "border-stone-200"
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2.5">
            <h3 className="text-base font-semibold text-stone-800">{patient.name}</h3>
            <span
              className={cn(
                "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium",
                st.bg,
                st.text,
                st.border,
                "border"
              )}
            >
              {st.label}
            </span>
            {patient.needsReview && (
              <span className="inline-flex items-center gap-1 rounded-md border border-rose-200 bg-rose-50 px-2 py-0.5 text-xs font-medium text-rose-600">
                <Stethoscope className="h-3 w-3" />
                需复查
              </span>
            )}
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-500">
            <span>{patient.caseNo}</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {patient.appointmentTime}
            </span>
            <span>{patient.doctor}医生</span>
            <span>{patient.chairNo}椅位</span>
          </div>
        </div>

        <div className="flex flex-col items-end gap-1.5">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50"
            title={`第 ${patient.currentAlignerNo} / ${patient.totalAligners} 副`}
          >
            <span className="text-sm font-bold text-teal-700" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              {patient.currentAlignerNo}/{patient.totalAligners}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-3 text-xs">
        <span className={cn("flex items-center gap-1", wt.color)}>
          {patient.previousWearStatus === "on_time" ? (
            <CheckCircle2 className="h-3.5 w-3.5" />
          ) : patient.previousWearStatus === "delayed" ? (
            <AlertTriangle className="h-3.5 w-3.5" />
          ) : (
            <Clock className="h-3.5 w-3.5" />
          )}
          上副{wt.label}
        </span>
        <span className="text-stone-300">|</span>
        <span className="text-stone-400">
          {patient.wearStartDate} ~ {patient.wearEndDate}
        </span>
      </div>

      {exceptionRecord && (
        <div className="mt-2.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-700">
          <span className="font-medium">{EXCEPTION_LABELS[exceptionRecord.reason]}</span>
          {exceptionRecord.note && <span className="ml-1.5 opacity-80">- {exceptionRecord.note}</span>}
        </div>
      )}

      {patient.status === "pending" && (
        <div className="mt-4 flex items-center gap-2 border-t border-stone-100 pt-3">
          <button
            onClick={() => onScan(patient)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-teal-700 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-teal-800"
          >
            <Package className="h-3.5 w-3.5" />
            扫码发放
          </button>
          <button
            onClick={() => onException(patient)}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-700 transition-colors hover:bg-amber-100"
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            异常备注
          </button>
        </div>
      )}
    </div>
  )
}
