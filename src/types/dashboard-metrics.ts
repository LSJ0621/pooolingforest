/**
 * 메인 대시보드 신규 지표 타입
 *
 * - MyWorkMetrics: 회계 팀장 본인의 처리/미처리 현황
 * - BlockTrendPoint: 일자별 차단 발생 건수 추이 (꺾은선 차트)
 *
 * docs/design/01-main-dashboard.md §⑤·⑥ 참고.
 */

/** 회계 팀장 본인의 작업 현황 */
export type MyWorkMetrics = {
  /** 오늘 처리한 총 건수 (승인 + 차단 해소) */
  todayProcessed: number;
  /** 오늘 승인 도장 찍은 건수 */
  todayApproved: number;
  /** 오늘 차단 해소 처리한 건수 */
  todayResolved: number;
  /** 미처리 건수 (처리 대기함과 동일 값 가정) */
  pendingCount: number;
};

/** 일별 차단 발생 추이 한 점 — BlockTrendCard 꺾은선 차트의 데이터 포인트 */
export type BlockTrendPoint = {
  /** YYYY-MM-DD */
  date: string;
  /** 그날 신규 차단된 차량 수 */
  count: number;
};
