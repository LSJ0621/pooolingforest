/**
 * Mock 대시보드 지표 — KPI 7일 추세 + 차단 추이 14일 + 내 작업 현황
 *
 * docs/design/01-main-dashboard.md §⑤·⑥ 참고.
 * 실제 API·DB 연동 없이 정적 값 사용.
 */

import type { BlockTrendPoint, MyWorkMetrics } from "@/types";

/** 최근 7일 추세 — KPI 카드 스파크라인용 (왼쪽=오래된, 오른쪽=오늘) */
export const mockKpiTrend = {
  /** 검증 완료 누적 */
  verified: [28, 30, 31, 30, 32, 33, 35],
  /** 주의 필요 */
  warning: [16, 15, 14, 14, 13, 13, 12],
  /** 차단 */
  blocked: [1, 2, 2, 3, 2, 2, 3],
  /** 부가세 손실 (KRW) */
  vatLoss: [
    180_000_000, 210_000_000, 230_000_000, 245_000_000, 265_000_000,
    280_000_000, 298_000_000,
  ],
};

/** 회계 팀장 본인의 작업 현황 */
export const mockMyWork: MyWorkMetrics = {
  todayProcessed: 12,
  todayApproved: 9,
  todayResolved: 3,
  pendingCount: 8,
};

/**
 * 최근 14일 일별 신규 차단 발생 건수 — BlockTrendCard 꺾은선 차트.
 * 마지막 항목이 오늘(2026-04-27).
 */
export const mockBlockTrend: BlockTrendPoint[] = [
  { date: "2026-04-14", count: 0 },
  { date: "2026-04-15", count: 1 },
  { date: "2026-04-16", count: 2 },
  { date: "2026-04-17", count: 1 },
  { date: "2026-04-18", count: 0 },
  { date: "2026-04-19", count: 1 },
  { date: "2026-04-20", count: 3 },
  { date: "2026-04-21", count: 2 },
  { date: "2026-04-22", count: 1 },
  { date: "2026-04-23", count: 0 },
  { date: "2026-04-24", count: 2 },
  { date: "2026-04-25", count: 4 },
  { date: "2026-04-26", count: 2 },
  { date: "2026-04-27", count: 1 },
];
