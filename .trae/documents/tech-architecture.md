## 1. 架构设计

```mermaid
graph TB
    subgraph "前端层"
        A["React SPA"] --> B["Zustand 状态管理"]
        A --> C["React Router 路由"]
        A --> D["Tailwind CSS 样式"]
    end
    subgraph "数据层"
        E["Mock 数据模块"] --> F["患者数据"]
        E --> G["发放记录"]
        E --> H["异常记录"]
    end
    B --> E
```

纯前端架构，使用 Zustand 管理状态 + Mock 数据模拟后端，后续可无缝接入真实 API。

## 2. 技术说明

- 前端：React@18 + TypeScript + Tailwind CSS@3 + Vite
- 初始化工具：vite-init（react-ts 模板）
- 后端：无（Mock 数据）
- 数据库：无（内存状态 + localStorage 持久化）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 患者发放页（默认首页），今日发放清单、扫码确认、异常备注 |
| /followup | 异常跟进页，待跟进列表、回访操作 |
| /stats | 简单统计页，发放量统计、异常分布、医生进度 |

## 4. API 定义

不适用（纯前端 Mock 数据）

### 数据类型定义

```typescript
interface Patient {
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
}

interface DistributionRecord {
  id: string
  patientId: string
  alignerNo: number
  batchCode: string
  startDate: string
  endDate: string
  distributedAt: string
  distributedBy: string
}

interface ExceptionRecord {
  id: string
  patientId: string
  reason: "no_show" | "reschedule" | "damaged" | "paused"
  note: string
  createdAt: string
  createdBy: string
  followUpStatus: "pending" | "contacted" | "rescheduled" | "resolved"
  followUpNote: string
  followUpAt: string
}
```

## 5. 服务端架构图

不适用

## 6. 数据模型

### 6.1 数据模型定义

```mermaid
erDiagram
    "Patient" ||--o{ "DistributionRecord" : "has"
    "Patient" ||--o{ "ExceptionRecord" : "has"
    "Patient" {
        string id PK
        string name
        string caseNo
        string doctor
        string chairNo
        string appointmentTime
        number currentAlignerNo
        number totalAligners
        string previousWearStatus
        boolean needsReview
        string status
    }
    "DistributionRecord" {
        string id PK
        string patientId FK
        number alignerNo
        string batchCode
        string startDate
        string endDate
        string distributedAt
        string distributedBy
    }
    "ExceptionRecord" {
        string id PK
        string patientId FK
        string reason
        string note
        string createdAt
        string createdBy
        string followUpStatus
        string followUpNote
        string followUpAt
    }
```

### 6.2 数据定义语言

使用 TypeScript 类型定义 + localStorage 持久化，不使用关系型数据库。
