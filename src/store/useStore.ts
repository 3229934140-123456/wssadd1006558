import { create } from "zustand"
import type { Patient, DistributionRecord, ExceptionRecord, ExceptionReason, FollowUpStatus } from "@/types"
import { MOCK_PATIENTS, MOCK_DISTRIBUTIONS, MOCK_EXCEPTIONS } from "@/data/mockData"

interface ClinicStore {
  patients: Patient[]
  distributions: DistributionRecord[]
  exceptions: ExceptionRecord[]
  filterDoctor: string
  filterChair: string
  filterTime: string
  searchQuery: string
  followUpFilter: FollowUpStatus | "all"

  setFilterDoctor: (v: string) => void
  setFilterChair: (v: string) => void
  setFilterTime: (v: string) => void
  setSearchQuery: (v: string) => void
  setFollowUpFilter: (v: FollowUpStatus | "all") => void

  distributePatient: (patientId: string, batchCode: string, operator: string) => void
  addException: (patientId: string, reason: ExceptionReason, note: string, operator: string) => void
  updateFollowUp: (exceptionId: string, status: FollowUpStatus, note: string) => void
  resolveException: (exceptionId: string) => void

  filteredPatients: () => Patient[]
  pendingCount: () => number
  distributedCount: () => number
  exceptionCount: () => number
  filteredExceptions: () => ExceptionRecord[]
}

export const useStore = create<ClinicStore>((set, get) => ({
  patients: MOCK_PATIENTS,
  distributions: MOCK_DISTRIBUTIONS,
  exceptions: MOCK_EXCEPTIONS,
  filterDoctor: "",
  filterChair: "",
  filterTime: "",
  searchQuery: "",
  followUpFilter: "all",

  setFilterDoctor: (v) => set({ filterDoctor: v }),
  setFilterChair: (v) => set({ filterChair: v }),
  setFilterTime: (v) => set({ filterTime: v }),
  setSearchQuery: (v) => set({ searchQuery: v }),
  setFollowUpFilter: (v) => set({ followUpFilter: v }),

  distributePatient: (patientId, batchCode, operator) => {
    const patient = get().patients.find((p) => p.id === patientId)
    if (!patient) return

    const now = new Date().toLocaleString("zh-CN", { hour12: false })
    const record: DistributionRecord = {
      id: `D${Date.now()}`,
      patientId,
      alignerNo: patient.currentAlignerNo,
      batchCode,
      startDate: patient.wearStartDate,
      endDate: patient.wearEndDate,
      distributedAt: now,
      distributedBy: operator,
    }

    set((state) => ({
      distributions: [...state.distributions, record],
      patients: state.patients.map((p) =>
        p.id === patientId ? { ...p, status: "distributed" as const } : p
      ),
    }))
  },

  addException: (patientId, reason, note, operator) => {
    const now = new Date().toLocaleString("zh-CN", { hour12: false })
    const record: ExceptionRecord = {
      id: `E${Date.now()}`,
      patientId,
      reason,
      note,
      createdAt: now,
      createdBy: operator,
      followUpStatus: "pending",
      followUpNote: "",
      followUpAt: "",
    }

    set((state) => ({
      exceptions: [...state.exceptions, record],
      patients: state.patients.map((p) =>
        p.id === patientId ? { ...p, status: "exception" as const } : p
      ),
    }))
  },

  updateFollowUp: (exceptionId, status, note) => {
    const now = new Date().toLocaleString("zh-CN", { hour12: false })
    set((state) => ({
      exceptions: state.exceptions.map((e) =>
        e.id === exceptionId
          ? { ...e, followUpStatus: status, followUpNote: note, followUpAt: now }
          : e
      ),
    }))
  },

  resolveException: (exceptionId) => {
    const exception = get().exceptions.find((e) => e.id === exceptionId)
    if (!exception) return

    set((state) => ({
      patients: state.patients.map((p) =>
        p.id === exception.patientId ? { ...p, status: "pending" as const } : p
      ),
      exceptions: state.exceptions.map((e) =>
        e.id === exceptionId ? { ...e, followUpStatus: "resolved" as const } : e
      ),
    }))
  },

  filteredPatients: () => {
    const { patients, filterDoctor, filterChair, filterTime, searchQuery } = get()
    return patients.filter((p) => {
      if (filterDoctor && p.doctor !== filterDoctor) return false
      if (filterChair && p.chairNo !== filterChair) return false
      if (filterTime && p.appointmentTime !== filterTime) return false
      if (searchQuery) {
        const q = searchQuery.toLowerCase()
        return (
          p.name.toLowerCase().includes(q) ||
          p.caseNo.toLowerCase().includes(q) ||
          p.batchCode.toLowerCase().includes(q)
        )
      }
      return true
    })
  },

  pendingCount: () => get().patients.filter((p) => p.status === "pending").length,
  distributedCount: () => get().patients.filter((p) => p.status === "distributed").length,
  exceptionCount: () => get().patients.filter((p) => p.status === "exception").length,

  filteredExceptions: () => {
    const { exceptions, followUpFilter } = get()
    if (followUpFilter === "all") return exceptions
    return exceptions.filter((e) => e.followUpStatus === followUpFilter)
  },
}))
