/**
 * Mock 알람 데이터 — 15개
 *
 * 분포:
 * - 🔴 긴급 (URGENT) 5건: HARD BLOCK 발생 차량 + 시간 임박
 * - 🟡 주의 (WARNING) 7건: SOFT WARN 패턴
 * - 🔵 정보 (INFO) 3건: 신고일 D-N, 외부감사 D-N, 한도 임박
 */

import type { Alarm } from "@/types";
import { mockVehicles } from "./vehicles";

// 차단 차량 인덱스 27, 28, 29 (vehicles.ts 참조)
const BLOCKED_VINS = mockVehicles
  .filter((v) => v.checklistResult === "BLOCKED")
  .map((v) => v.vin);

const WARNING_VINS = mockVehicles
  .filter((v) => v.checklistResult === "WARNING")
  .map((v) => v.vin);

export const mockAlarms: Alarm[] = [
  // ─── 🔴 긴급 ───
  {
    id: "alm-001",
    level: "URGENT",
    targetVin: BLOCKED_VINS[0],
    title: "압류 발견, 릴리즈 차단",
    source: { kind: "REQUIRED_CHECKLIST", itemId: "NO_LIEN" },
    triggeredAt: "2026-04-27T08:32:00Z",
    currentState: "릴리즈 차단됨 (필수 항목 실패)",
    requiredAction: "압류 해제 후 자동차365 재조회",
  },
  {
    id: "alm-002",
    level: "URGENT",
    targetVin: BLOCKED_VINS[1],
    title: "매도인 신원 불일치 — 경찰서 조회 필요",
    source: { kind: "REQUIRED_CHECKLIST", itemId: "THEFT_CHECK" },
    triggeredAt: "2026-04-27T08:42:00Z",
    currentState: "릴리즈 차단됨 (필수 항목 실패)",
    requiredAction: "관할 경찰서 차적조회 결과 첨부",
  },
  {
    id: "alm-003",
    level: "URGENT",
    targetVin: BLOCKED_VINS[2],
    title: "매입증빙 5종 누락 (이전등록 미첨부)",
    source: { kind: "REQUIRED_CHECKLIST", itemId: "PURCHASE_DOCS_5" },
    triggeredAt: "2026-04-27T08:55:00Z",
    currentState: "릴리즈 차단됨 (필수 항목 실패)",
    requiredAction: "이전등록증 첨부 요청 (영업 담당자에게 보완 요청)",
  },
  {
    id: "alm-004",
    level: "URGENT",
    title: "수출신고 D-3일, 적재 미완료 시 신고취소 임박",
    source: { kind: "TIME", reason: "EXPORT_DECLARATION_DEADLINE" },
    triggeredAt: "2026-04-27T07:00:00Z",
    currentState: "릴리즈 차단 아님 / 시간 리스크 긴급",
    requiredAction: "적재 완료 또는 신고 일정 재확인",
  },
  {
    id: "alm-005",
    level: "URGENT",
    targetVin: BLOCKED_VINS[2],
    title: "이전등록 미완료, 검증 단계 정지",
    source: { kind: "REQUIRED_CHECKLIST", itemId: "OWNERSHIP_TRANSFER" },
    triggeredAt: "2026-04-27T09:10:00Z",
    currentState: "릴리즈 차단됨 (필수 항목 실패)",
    requiredAction: "차량등록사업소 이전등록 처리 후 시스템 갱신",
  },

  // ─── 🟡 주의 ───
  {
    id: "alm-006",
    level: "WARNING",
    targetVin: WARNING_VINS[0],
    title: "매입↔매출 패턴 비대칭 (현금 매입 + 영세율 수출)",
    source: { kind: "OPTIONAL_CHECKLIST", itemId: "CASH_VS_ZERO_RATE" },
    triggeredAt: "2026-04-27T07:30:00Z",
  },
  {
    id: "alm-007",
    level: "WARNING",
    targetVin: WARNING_VINS[0],
    title: "매입가 대비 매출가 비정상 마진 (+92%)",
    source: { kind: "OPTIONAL_CHECKLIST", itemId: "ABNORMAL_MARGIN" },
    triggeredAt: "2026-04-27T07:30:00Z",
  },
  {
    id: "alm-008",
    level: "WARNING",
    targetVin: WARNING_VINS[1],
    title: "매입가 대비 매출가 비정상 마진 (+59%)",
    source: { kind: "OPTIONAL_CHECKLIST", itemId: "ABNORMAL_MARGIN" },
    triggeredAt: "2026-04-27T07:45:00Z",
  },
  {
    id: "alm-009",
    level: "WARNING",
    targetVin: WARNING_VINS[2],
    title: "VIN 각인 사진 품질 낮음, 보강 권장",
    source: { kind: "OPTIONAL_CHECKLIST", itemId: "THEFT_RECONFIRM" },
    triggeredAt: "2026-04-27T08:00:00Z",
  },
  {
    id: "alm-010",
    level: "WARNING",
    targetVin: WARNING_VINS[3],
    title: "의제매입세액공제 분기 한도 85% 도달",
    source: { kind: "OPTIONAL_CHECKLIST", itemId: "DEEMED_DEDUCTION_LIMIT" },
    triggeredAt: "2026-04-27T08:15:00Z",
  },
  {
    id: "alm-011",
    level: "WARNING",
    targetVin: WARNING_VINS[4],
    title: "매입↔매출 패턴 비대칭 (현금 매입 + 영세율 수출)",
    source: { kind: "OPTIONAL_CHECKLIST", itemId: "CASH_VS_ZERO_RATE" },
    triggeredAt: "2026-04-27T08:25:00Z",
  },
  {
    id: "alm-012",
    level: "WARNING",
    targetVin: WARNING_VINS[4],
    title: "매입가 대비 매출가 비정상 마진 (+67%)",
    source: { kind: "OPTIONAL_CHECKLIST", itemId: "ABNORMAL_MARGIN" },
    triggeredAt: "2026-04-27T08:25:00Z",
  },

  // ─── 🔵 정보 ───
  {
    id: "alm-013",
    level: "INFO",
    title: "외부감사 D-30일",
    source: { kind: "TIME", reason: "AUDIT_DUE" },
    triggeredAt: "2026-04-27T06:00:00Z",
  },
  {
    id: "alm-014",
    level: "INFO",
    title: "의제매입세액공제 분기 한도 80% 임박",
    source: { kind: "SYSTEM", reason: "DEDUCTION_LIMIT" },
    triggeredAt: "2026-04-27T06:30:00Z",
  },
  {
    id: "alm-015",
    level: "INFO",
    title: "수출신고 D-7일 (4건 편성 준비 중)",
    source: { kind: "TIME", reason: "EXPORT_DECLARATION_DEADLINE" },
    triggeredAt: "2026-04-27T07:00:00Z",
  },
];

/** 알람을 (level=URGENT > WARNING > INFO) → 최신 순으로 정렬 */
export function sortAlarms(list: Alarm[] = mockAlarms): Alarm[] {
  const order = { URGENT: 0, WARNING: 1, INFO: 2 } as const;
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
    warning: list.filter((a) => a.level === "WARNING").length,
    info: list.filter((a) => a.level === "INFO").length,
  };
}
