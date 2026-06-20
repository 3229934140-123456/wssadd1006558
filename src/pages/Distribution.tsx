import { useState } from "react"
import type { Patient } from "@/types"
import { useStore } from "@/store/useStore"
import { DOCTORS, CHAIRS, TIME_SLOTS } from "@/data/mockData"
import StatCard from "@/components/StatCard"
import PatientCard from "@/components/PatientCard"
import ScanModal from "@/components/ScanModal"
import ExceptionModal from "@/components/ExceptionModal"
import { Clock, Package, AlertTriangle, Search, Filter } from "lucide-react"

export default function Distribution() {
  const {
    filterDoctor,
    filterChair,
    filterTime,
    searchQuery,
    setFilterDoctor,
    setFilterChair,
    setFilterTime,
    setSearchQuery,
    filteredPatients,
    pendingCount,
    distributedCount,
    exceptionCount,
  } = useStore()

  const [scanPatient, setScanPatient] = useState<Patient | null>(null)
  const [exceptionPatient, setExceptionPatient] = useState<Patient | null>(null)

  const patients = filteredPatients()

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-stone-800">今日发放清单</h2>
        <p className="mt-0.5 text-sm text-stone-400">
          管理今日到诊患者的隐形矫治器发放
        </p>
      </div>

      <div className="mb-5 grid grid-cols-3 gap-4">
        <StatCard label="待发放" value={pendingCount()} icon={<Package className="h-5 w-5" />} color="teal" />
        <StatCard label="已发放" value={distributedCount()} icon={<Clock className="h-5 w-5" />} color="green" />
        <StatCard label="异常" value={exceptionCount()} icon={<AlertTriangle className="h-5 w-5" />} color="amber" />
      </div>

      <div className="mb-5 flex items-center gap-3 rounded-xl border border-stone-200 bg-white px-4 py-3">
        <Filter className="h-4 w-4 text-stone-400" />
        <select
          value={filterDoctor}
          onChange={(e) => setFilterDoctor(e.target.value)}
          className="rounded-lg border border-stone-200 px-3 py-1.5 text-sm text-stone-600 focus:border-teal-500 focus:outline-none"
        >
          <option value="">全部医生</option>
          {DOCTORS.map((d) => (
            <option key={d} value={d}>{d}医生</option>
          ))}
        </select>

        <select
          value={filterChair}
          onChange={(e) => setFilterChair(e.target.value)}
          className="rounded-lg border border-stone-200 px-3 py-1.5 text-sm text-stone-600 focus:border-teal-500 focus:outline-none"
        >
          <option value="">全部椅位</option>
          {CHAIRS.map((c) => (
            <option key={c} value={c}>{c}椅位</option>
          ))}
        </select>

        <select
          value={filterTime}
          onChange={(e) => setFilterTime(e.target.value)}
          className="rounded-lg border border-stone-200 px-3 py-1.5 text-sm text-stone-600 focus:border-teal-500 focus:outline-none"
        >
          <option value="">全部时段</option>
          {TIME_SLOTS.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        <div className="ml-auto flex items-center gap-2">
          <Search className="h-4 w-4 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索姓名、病例号或批次号"
            className="w-52 rounded-lg border border-stone-200 px-3 py-1.5 text-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {patients.map((patient) => (
          <PatientCard
            key={patient.id}
            patient={patient}
            onScan={setScanPatient}
            onException={setExceptionPatient}
          />
        ))}
      </div>

      {patients.length === 0 && (
        <div className="mt-16 flex flex-col items-center text-stone-400">
          <Package className="mb-3 h-12 w-12" />
          <p className="text-sm">暂无匹配的患者记录</p>
        </div>
      )}

      {scanPatient && (
        <ScanModal patient={scanPatient} onClose={() => setScanPatient(null)} />
      )}
      {exceptionPatient && (
        <ExceptionModal patient={exceptionPatient} onClose={() => setExceptionPatient(null)} />
      )}
    </div>
  )
}
