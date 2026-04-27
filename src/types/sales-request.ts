/**
 * 영업팀 긴급 처리 요청 도메인 타입
 *
 * 영업 담당자가 자기 차량(차단·주의 상태)에 대해 회계 팀장에게
 * "급하게 봐 달라" 라고 직접 보낸 메시지 인박스.
 * docs/design/01-main-dashboard.md §④ 영업팀 긴급 처리 요청 참고.
 */

export type SalesUrgentRequest = {
  /** 요청 ID */
  id: string;
  /** 대상 차량 VIN */
  vin: string;
  /** 요청한 영업 담당자 이름 */
  requesterName: string;
  /** 요청자 소속 팀 (예: "수출영업1팀") */
  requesterTeam: string;
  /** 요청 메시지 본문 — 1~2문장 */
  message: string;
  /** 관련 체크리스트 항목 라벨 (예: "필수 ⑧ 도난 조회 미완료") */
  relatedIssue?: string;
  /** 요청 시각 ISO */
  requestedAt: string;
};
