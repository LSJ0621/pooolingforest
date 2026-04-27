/**
 * Mock 영업팀 긴급 처리 요청 — 4건
 *
 * 영업 담당자가 차단·주의 차량에 대해 회계 팀장에게 보낸 메시지.
 * docs/design/01-main-dashboard.md §④ 참고.
 */

import type { SalesUrgentRequest } from "@/types";
import { mockVehicles } from "./vehicles";

// 차단·주의 차량을 골라 요청 대상으로 사용
const BLOCKED_VINS = mockVehicles
  .filter((v) => v.checklistResult === "BLOCKED")
  .map((v) => v.vin);

const WARNING_VINS = mockVehicles
  .filter((v) => v.checklistResult === "WARNING")
  .map((v) => v.vin);

export const mockSalesUrgentRequests: SalesUrgentRequest[] = [
  {
    id: "req-001",
    vin: BLOCKED_VINS[0] ?? "",
    requesterName: "박영업",
    requesterTeam: "수출영업1팀",
    message:
      "압류 해제 등기 받아왔습니다. 차단 해소 후 재검증 부탁드립니다. 내일까지 회계 승인 부탁드립니다.",
    relatedIssue: "필수 ④ 압류 미해제",
    requestedAt: "2026-04-27T08:35:00Z",
  },
  {
    id: "req-002",
    vin: BLOCKED_VINS[1] ?? "",
    requesterName: "김영업",
    requesterTeam: "수출영업2팀",
    message:
      "매도인 신원 재확인 완료, 경찰서 차적조회 회신 결과 첨부했습니다. 차단 해소 검토 부탁드립니다.",
    relatedIssue: "필수 ⑧ 도난 의심 미조회",
    requestedAt: "2026-04-27T07:50:00Z",
  },
  {
    id: "req-003",
    vin: WARNING_VINS[0] ?? "",
    requesterName: "이영업",
    requesterTeam: "수출영업1팀",
    message:
      "비대칭 마진 사유 보고서 첨부했습니다. 동남아 도매 시세 기준으로 정상 거래임을 확인 부탁드립니다.",
    relatedIssue: "주의 ② 비정상 마진 (+92%)",
    requestedAt: "2026-04-27T06:20:00Z",
  },
  {
    id: "req-004",
    vin: WARNING_VINS[1] ?? "",
    requesterName: "최영업",
    requesterTeam: "수출영업3팀",
    message:
      "현금 매입 영수증 보강하고 매도인 신분증 사본 추가했습니다. 검증 통과시켜 주시면 영업에서 후속 처리하겠습니다.",
    relatedIssue: "주의 ① 현금↔영세율 비대칭",
    requestedAt: "2026-04-26T22:10:00Z",
  },
];

/** 요청을 최신순(요청 시각 내림차순)으로 정렬 */
export function sortSalesRequests(
  list: SalesUrgentRequest[] = mockSalesUrgentRequests,
): SalesUrgentRequest[] {
  return [...list].sort((a, b) => b.requestedAt.localeCompare(a.requestedAt));
}
