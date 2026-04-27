/**
 * 현재 로그인 사용자 + 회계팀원 명단 (mock)
 *
 * 실제 인증·세션은 본 과제 범위 밖. 정적 mock 1명을 "현 사용자"로 가정한다.
 * 차량 관리 페이지의 담당자 컬럼·대시보드 회계 승인 대기 큐 필터에서 사용.
 */

export const CURRENT_USER = {
  name: "김민지",
  role: "회계팀장",
  initial: "민",
} as const;

/** 회계팀원 5명 — 김민지(팀장 + 현 사용자) + 팀원 4명. mock 차량의 담당자 분배에 사용. */
export const ACCOUNTING_TEAM = [
  "김민지", // 팀장 + 현 사용자
  "이수진",
  "박지호",
  "최영준",
  "정아라",
] as const;

export type AccountantName = (typeof ACCOUNTING_TEAM)[number];
