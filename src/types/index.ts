export interface Patient {
  id: string
  name: string
  caseNo: string
  doctor: string
  chairNo: string
  appointmentTime: string
  currentAlignerNo: number
  totalAligners: number
  previousWearStatus: "on_time" | "delayed" | "unknown"
  needsReview: boolean
  status: "pending" | "distributed" | "exception"
  batchCode: string
  wearStartDate: string
  wearEndDate: string
}

export interface DistributionRecord {
  id: string
  patientId: string
  alignerNo: number
  batchCode: string
  startDate: string
  endDate: string
  distributedAt: string
  distributedBy: string
}

export type ExceptionReason = "no_show" | "reschedule" | "damaged" | "paused"
export type FollowUpStatus = "pending" | "contacted" | "rescheduled" | "resolved"

export interface ExceptionRecord {
  id: string
  patientId: string
  reason: ExceptionReason
  note: string
  createdAt: string
  createdBy: string
  followUpStatus: FollowUpStatus
  followUpNote: string
  followUpAt: string
}

export const EXCEPTION_LABELS: Record<ExceptionReason, string> = {
  no_show: "爽约",
  reschedule: "改期",
  damaged: "牙套破损",
  paused: "医生暂停",
}

export const FOLLOWUP_STATUS_LABELS: Record<FollowUpStatus, string> = {
  pending: "待跟进",
  contacted: "已联系",
  rescheduled: "已改期",
  resolved: "已解决",
}

export const WEAR_STATUS_LABELS: Record<Patient["previousWearStatus"], string> = {
  on_time: "按时佩戴",
  delayed: "佩戴延迟",
  unknown: "未知",
}
