/**
 * 부가세 손실 KPI 계산 로직
 *
 * 세무 리스크 항목만 계산 대상.
 * 압류·말소·이전등록·VIN 같은 법적/물리적 리스크는 별도이며 여기선 잡지 않음.
 *
 * 계산 대상 4개 항목 (체크리스트 13개 중):
 * - 필수 ⑤ 핵심 매입증빙 5종 누락 → 매입가 × 10/110
 * - 필수 ⑥ 수출신고필증 번호 미입력 → 매출가 × 10%
 * - 주의 ① 현금매입 + 영세율 비대칭 → 매출가 × 10% × 0.4
 * - 주의 ⑤ 의제매입세액공제 한도 초과분 → 한도 초과 매입가 × 10/110
 *
 * docs/business-logic.md §4 ① 참고.
 */

import type { OptionalChecklistItem, RequiredChecklistItem, Vehicle } from "@/types";

/** 부정행위 추징 가산세율 (40%) */
const FRAUD_PENALTY_RATE = 0.4;

/** 영세율 0% 부인 시 매출세액 비율 (10%) */
const ZERO_RATE_REVERSAL_RATE = 0.1;

/** 의제매입세액공제 비율 10/110 */
const DEEMED_DEDUCTION_RATIO = 10 / 110;

// ─────────────────────────────────────────────────────────
// 차량 1대 손실 계산
// ─────────────────────────────────────────────────────────

/**
 * 차량 1대의 예상 부가세 손실 (KRW).
 * 채점된 체크리스트가 필요하므로 Vehicle.checklist를 사용한다.
 */
export function calculateVehicleVatLoss(vehicle: Vehicle): number {
  let loss = 0;

  const required = vehicle.checklist.required;
  const optional = vehicle.checklist.optional;

  // 필수 ⑤ 매입증빙 누락 → 의제공제 부인 (매입가 × 10/110)
  if (find(required, "PURCHASE_DOCS_5")?.status === "BLOCK") {
    loss += vehicle.purchase.price * DEEMED_DEDUCTION_RATIO;
  }

  // 필수 ⑥ 수출신고필증 번호 미입력 → 영세율 부인 (매출가 × 10%)
  if (find(required, "EXPORT_MRN")?.status === "BLOCK" && vehicle.sales) {
    loss += vehicle.sales.priceKrw * ZERO_RATE_REVERSAL_RATE;
  }

  // 주의 ① 현금매입 + 영세율 비대칭 → 가공매입 의심 추징 추정
  if (find(optional, "CASH_VS_ZERO_RATE")?.status === "WARN" && vehicle.sales) {
    loss +=
      vehicle.sales.priceKrw * ZERO_RATE_REVERSAL_RATE * FRAUD_PENALTY_RATE;
  }

  // 주의 ⑤ 의제매입세액공제 한도 임박 — 차량별로는 정확 계산 어려움.
  // 본 함수에서는 한도 초과로 인한 손실은 별도 함수(calculateQuarterLimitLoss)에서 처리.

  return Math.round(loss);
}

/**
 * 분기 의제공제 한도 초과로 인한 손실 추정.
 * @param totalDeemedDeduction 분기 누적 신청한 의제공제 합계
 * @param limit 분기 한도
 */
export function calculateQuarterLimitLoss(
  totalDeemedDeduction: number,
  limit: number,
): number {
  if (totalDeemedDeduction <= limit) return 0;
  return Math.round(totalDeemedDeduction - limit);
}

// ─────────────────────────────────────────────────────────
// 합계 (대시보드 KPI용)
// ─────────────────────────────────────────────────────────

/**
 * 차량 리스트 전체의 부가세 손실 합계.
 * BLOCKED / WARNING 상태 차량만 카운트 (VERIFIED는 0원).
 */
export function calculateTotalVatLoss(vehicles: Vehicle[]): {
  total: number;
  count: number;
} {
  let total = 0;
  let count = 0;
  for (const v of vehicles) {
    if (v.checklistResult === "VERIFIED") continue;
    const loss = calculateVehicleVatLoss(v);
    if (loss > 0) {
      total += loss;
      count += 1;
    }
  }
  return { total, count };
}

// ─────────────────────────────────────────────────────────
// 헬퍼
// ─────────────────────────────────────────────────────────

function find<T extends { id: string }>(
  list: T[],
  id: RequiredChecklistItem["id"] | OptionalChecklistItem["id"],
): T | undefined {
  return list.find((it) => it.id === id);
}
