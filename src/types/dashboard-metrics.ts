/**
 * 메인 대시보드 신규 지표 타입
 *
 * - TodayFlowMetrics: 오늘의 흐름 (등록·검증·승인·차단 + 어제 대비)
 * - MyWorkMetrics: 회계 팀장 본인의 처리/미처리 현황
 *
 * docs/design/01-main-dashboard.md §⑤·⑥ 참고.
 */

/** 오늘 회사가 굴러간 만큼 보여주는 4종 카운터 */
export type TodayFlowMetrics = {
  /** 오늘 매집 등록된 차량 수 */
  registered: number;
  /** 오늘 검증 완료된 차량 수 */
  verified: number;
  /** 오늘 회계가 릴리즈 승인한 차량 수 */
  released: number;
  /** 오늘 차단 발생한 차량 수 */
  blocked: number;
  /** 어제 같은 항목 — KpiDeltaBadge 입력용 */
  yesterday: {
    registered: number;
    verified: number;
    released: number;
    blocked: number;
  };
};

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
  /** 5일 이상 답 없는 보완 요청 건수 */
  staleRequestCount: number;
};
