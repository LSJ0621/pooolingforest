/**
 * Mock 대시보드 신규 지표 — 오늘의 흐름 + 내 작업 현황
 *
 * docs/design/01-main-dashboard.md §⑤·⑥ 참고.
 * 실제 API·DB 연동 없이 정적 값 사용.
 */

import type { MyWorkMetrics, TodayFlowMetrics } from "@/types";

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

/** 오늘의 흐름 — 등록·검증·승인·차단 + 어제 대비 */
export const mockTodayFlow: TodayFlowMetrics = {
  registered: 8,
  verified: 5,
  released: 3,
  blocked: 1,
  yesterday: {
    registered: 6,
    verified: 7,
    released: 4,
    blocked: 0,
  },
};

/** 회계 팀장 본인의 작업 현황 */
export const mockMyWork: MyWorkMetrics = {
  todayProcessed: 12,
  todayApproved: 9,
  todayResolved: 3,
  pendingCount: 8,
  staleRequestCount: 3,
};
