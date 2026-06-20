import { cn } from "@/lib/utils"
import type { ExceptionRecord } from "@/types"
import { EXCEPTION_LABELS, FOLLOWUP_STATUS_LABELS } from "@/types"
import type { Patient } from "@/types"
import { Clock, MessageSquare } from "lucide-react"

interface FollowUpCardProps {
  exception: ExceptionRecord
  patient: Patient | undefined
  onAction: (exception: ExceptionRecord) => void
}

const reasonColors: Record<string, string> = {
  no_show: "bg-rose-100 text-rose-700",
  reschedule: "bg-amber-100 text-amber-700",
  damaged: "bg-orange-100 text-orange-700",
  paused: "bg-stone-100 text-stone-700",
}

const statusColors: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  contacted: "bg-sky-100 text-sky-700",
  rescheduled: "bg-violet-100 text-violet-700",
  resolved: "bg-emerald-100 text-emerald-700",
}

export default function FollowUpCard({ exception, patient, onAction }: FollowUpCardProps) {
  if (!patient) return null

  return (
    <div className="rounded-xl border border-stone-200 bg-white p-5 transition-all hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-semibold text-stone-800">{patient.name}</h3>
            <span
              className={cn(
                "rounded-md px-2 py-0.5 text-xs font-medium",
                reasonColors[exception.reason]
              )}
            >
              {EXCEPTION_LABELS[exception.reason]}
            </span>
            <span
              className={cn(
                "rounded-md px-2 py-0.5 text-xs font-medium",
                statusColors[exception.followUpStatus]
              )}
            >
              {FOLLOWUP_STATUS_LABELS[exception.followUpStatus]}
            </span>
          </div>

          <div className="mt-1.5 flex items-center gap-3 text-xs text-stone-500">
            <span>{patient.caseNo}</span>
            <span>{patient.doctor}医生</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {exception.createdAt}
            </span>
          </div>
        </div>
      </div>

      {exception.note && (
        <div className="mt-3 flex items-start gap-1.5 rounded-lg bg-stone-50 px-3 py-2 text-xs text-stone-600">
          <MessageSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-stone-400" />
          {exception.note}
        </div>
      )}

      {exception.followUpNote && (
        <div className="mt-2 flex items-start gap-1.5 rounded-lg border border-sky-100 bg-sky-50 px-3 py-2 text-xs text-sky-700">
          <MessageSquare className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          回访记录：{exception.followUpNote}
        </div>
      )}

      {exception.followUpStatus !== "resolved" && (
        <div className="mt-4 flex items-center gap-2 border-t border-stone-100 pt-3">
          <button
            onClick={() => onAction(exception)}
            className="flex items-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-teal-800"
          >
            <Clock className="h-3.5 w-3.5" />
            回访跟进
          </button>
        </div>
      )}
    </div>
  )
}
