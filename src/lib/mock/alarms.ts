/**
 * Mock 알람 데이터 — 7건 (사후 차단 시나리오 + 일상 공지)
 *
 * 분포:
 * - 🔴 긴급 (URGENT) 4건: 회계 승인 후 사후 차단 발생 — 자동차365·카히스토리·세무서·관세사
 *   외부 신호 갱신 결과 신규 압류·도난·문서위조·수출신고 정정이 감지된 케이스.
 *   회계 팀장이 즉시 영업·관세사에 통보해야 하는 시나리오.
 * - 🔵 정보 (INFO) 3건: 외부감사 D-N, 부가세 신고 D-N, 의제공제 한도 임박
 *
 * 검증 단계의 일상 BLOCKED/WARNING 차량은 차량 관리(`/vehicles`) 페이지에서 회계가
 * 직접 처리하므로 알람으로 또 띄우지 않는다.
 */

import type { Alarm } from "@/types";
import { mockVehicles } from "./vehicles";

// 사후 차단 시연 대상 — 이미 통과(SEAL_CONFIRMED·LOADED) 된 차량의 VIN 4개를 골라
// "통과 후 사후 차단" 시나리오의 targetVin 으로 사용한다.
// (실제 vehicle.status·checklistResult 는 변경하지 않는다 — mock 메시지에서만 시점 표현.)
const POST_APPROVED_VINS = mockVehicles
  .filter((v) => v.status === "SEAL_CONFIRMED" || v.status === "LOADED")
  .map((v) => v.vin);

export const mockAlarms: Alarm[] = [
  // ─── 🔴 긴급 — 사후 차단 시나리오 ───
  {
    id: "alm-001",
    level: "URGENT",
    targetVin: POST_APPROVED_VINS[0],
    title: "압류 등기 신규 발견 — 자동 차단됨",
    source: { kind: "REQUIRED_CHECKLIST", itemId: "NO_LIEN" },
    triggeredAt: "2026-04-27T08:32:00Z",
    currentState: "회계 승인 통과 후 자동차365 갱신 결과 신규 압류 발견",
    requiredAction: "즉시 영업에 통보 + 컨테이너 적재 보류 요청",
  },
  {
    id: "alm-002",
    level: "URGENT",
    targetVin: POST_APPROVED_VINS[1],
    title: "도난 신고 신규 등록 확인 — 자동 차단됨",
    source: { kind: "REQUIRED_CHECKLIST", itemId: "THEFT_CHECK" },
    triggeredAt: "2026-04-27T08:42:00Z",
    currentState: "카히스토리 갱신 결과 도난 수배 등록 확인",
    requiredAction: "관할 경찰서 신고 + 영업·관세사 통보",
  },
  {
    id: "alm-003",
    level: "URGENT",
    targetVin: POST_APPROVED_VINS[2],
    title: "첨부 매입증빙 위조 판정 — 자동 차단됨",
    source: { kind: "REQUIRED_CHECKLIST", itemId: "PURCHASE_DOCS_5" },
    triggeredAt: "2026-04-27T08:55:00Z",
    currentState: "세무서 회신 결과 매도인 신분증 위조 확정",
    requiredAction: "매도인 재확인·법무 검토 + 부가세 영향 분석",
  },
  {
    id: "alm-004",
    level: "URGENT",
    targetVin: POST_APPROVED_VINS[3],
    title: "수출신고필증 정정 사유 발생 — 자동 차단됨",
    source: { kind: "REQUIRED_CHECKLIST", itemId: "EXPORT_MRN" },
    triggeredAt: "2026-04-27T09:10:00Z",
    currentState: "관세사 통보 — HS 코드 정정 필요",
    requiredAction: "관세사 정정 신청 후 재확인",
  },

  // ─── 🔵 정보 — 일상 공지 ───
  {
    id: "alm-005",
    level: "INFO",
    title: "외부감사 D-30일",
    source: { kind: "TIME", reason: "AUDIT_DUE" },
    triggeredAt: "2026-04-27T06:00:00Z",
  },
  {
    id: "alm-006",
    level: "INFO",
    title: "분기 부가세 신고 D-7일",
    source: { kind: "TIME", reason: "EXPORT_DECLARATION_DEADLINE" },
    triggeredAt: "2026-04-27T06:30:00Z",
  },
  {
    id: "alm-007",
    level: "INFO",
    title: "의제매입세액공제 분기 한도 80% 도달",
    source: { kind: "SYSTEM", reason: "DEDUCTION_LIMIT" },
    triggeredAt: "2026-04-27T07:00:00Z",
  },
];

/** 알람을 (level=URGENT > INFO) → 최신 순으로 정렬 */
export function sortAlarms(list: Alarm[] = mockAlarms): Alarm[] {
  const order = { URGENT: 0, INFO: 1 } as const;
  return [...list].sort((a, b) => {
    const lv = order[a.level] - order[b.level];
    if (lv !== 0) return lv;
    return b.triggeredAt.localeCompare(a.triggeredAt);
  });
}

/** 단계별 카운트 */
export function alarmCounts(list: Alarm[] = mockAlarms) {
  return {
    urgent: list.filter((a) => a.level === "URGENT").length,
    info: list.filter((a) => a.level === "INFO").length,
  };
}
