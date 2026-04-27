/**
 * 상태 시각화 매핑 단일 출처
 *
 * ChecklistResult / AlarmLevel / MatchingStatus 등 상태 값을
 * 컴포넌트가 일관된 톤·아이콘·라벨로 표시하도록 매핑.
 *
 * 모든 페이지·컴포넌트는 본 파일을 import 하여 신호등 색상이 어긋나지 않게 한다.
 */

import {
  AlertTriangle,
  CheckCircle2,
  Info,
  Megaphone,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import {
  ALARM_LEVEL_LABEL,
  CHECKLIST_RESULT_LABEL,
  MATCHING_STATUS_LABEL,
  type AlarmLevel,
  type ChecklistResult,
  type MatchingStatus,
} from "@/types";

// ─────────────────────────────────────────────────────────
// Tone — 디자인 시스템의 신호등 토큰
// ─────────────────────────────────────────────────────────

export type StatusTone =
  | "success" //     🟢 검증 완료
  | "warning" //     🟡 주의
  | "destructive" // 🔴 차단·긴급
  | "info" //        🔵 정보
  | "muted"; //      회색 (비활성·N/A)

export type StatusVisual = {
  tone: StatusTone;
  icon: LucideIcon;
  label: string;
};

// ─────────────────────────────────────────────────────────
// 도메인 상태 → Visual 매핑
// ─────────────────────────────────────────────────────────

export const checklistResultVisual: Record<ChecklistResult, StatusVisual> = {
  VERIFIED: {
    tone: "success",
    icon: CheckCircle2,
    label: CHECKLIST_RESULT_LABEL.VERIFIED,
  },
  WARNING: {
    tone: "warning",
    icon: AlertTriangle,
    label: CHECKLIST_RESULT_LABEL.WARNING,
  },
  BLOCKED: {
    tone: "destructive",
    icon: XCircle,
    label: CHECKLIST_RESULT_LABEL.BLOCKED,
  },
};

export const alarmLevelVisual: Record<AlarmLevel, StatusVisual> = {
  URGENT: {
    tone: "destructive",
    icon: XCircle,
    label: ALARM_LEVEL_LABEL.URGENT,
  },
  // 영업팀 긴급요청 — 차단 사유는 아니므로 노란색(warning) 톤 + 메가폰 아이콘
  SALES: {
    tone: "warning",
    icon: Megaphone,
    label: ALARM_LEVEL_LABEL.SALES,
  },
  INFO: { tone: "info", icon: Info, label: ALARM_LEVEL_LABEL.INFO },
};

export const matchingStatusVisual: Record<MatchingStatus, StatusVisual> = {
  OK: {
    tone: "success",
    icon: CheckCircle2,
    label: MATCHING_STATUS_LABEL.OK,
  },
  WARN: {
    tone: "warning",
    icon: AlertTriangle,
    label: MATCHING_STATUS_LABEL.WARN,
  },
  BROKEN: {
    tone: "destructive",
    icon: XCircle,
    label: MATCHING_STATUS_LABEL.BROKEN,
  },
};

// ─────────────────────────────────────────────────────────
// Tone → Tailwind 클래스 매핑
// 컴포넌트는 tone을 받아 아래 헬퍼로 클래스 결정 → 인라인 hex 0건 보장
// ─────────────────────────────────────────────────────────

export const toneBgSoft: Record<StatusTone, string> = {
  success: "bg-green-50",
  warning: "bg-yellow-50",
  destructive: "bg-red-50",
  info: "bg-sky-50",
  muted: "bg-slate-50",
};

export const toneText: Record<StatusTone, string> = {
  success: "text-green-700",
  warning: "text-yellow-700",
  destructive: "text-red-700",
  info: "text-sky-700",
  muted: "text-slate-600",
};

export const toneBorder: Record<StatusTone, string> = {
  success: "border-green-200",
  warning: "border-yellow-200",
  destructive: "border-red-200",
  info: "border-sky-200",
  muted: "border-slate-200",
};

/** 카드 좌측 4px 보더 — KPI 카드·알람 아이템 등에서 사용 */
export const toneBorderLeft: Record<StatusTone, string> = {
  success: "border-l-green-600",
  warning: "border-l-yellow-500",
  destructive: "border-l-red-600",
  info: "border-l-sky-600",
  muted: "border-l-slate-400",
};

/** 솔리드 — 진하게 칠한 표시 (필요 시) */
export const toneSolidBg: Record<StatusTone, string> = {
  success: "bg-green-600",
  warning: "bg-yellow-600",
  destructive: "bg-red-600",
  info: "bg-sky-600",
  muted: "bg-slate-500",
};
