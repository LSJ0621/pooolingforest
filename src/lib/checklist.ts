/**
 * 선적 전 체크리스트 채점 로직 (룰 2)
 *
 * 차량 1대를 받아 13개 항목을 채점하고 3분류 결과를 도출한다.
 * - 필수 8개: 1건이라도 BLOCK → 차량 BLOCKED
 * - 주의 5개: 1건이라도 WARN → 차량 WARNING
 * - 그 외 → VERIFIED
 *
 * docs/business-logic.md §2 참고.
 */

import {
  OPTIONAL_CHECKLIST_LABEL,
  REQUIRED_CHECKLIST_LABEL,
  type ChecklistResult,
  type OptionalChecklistItem,
  type RequiredChecklistItem,
  type Vehicle,
  type VehicleChecklist,
} from "@/types";
import { validateVin } from "./vin";

// ─────────────────────────────────────────────────────────
// 개별 항목 평가 함수
// ─────────────────────────────────────────────────────────

/** ① VIN 형식 검증 — VIN 체크디지트 + 금지문자 */
function evalVinFormat(v: Vehicle): RequiredChecklistItem {
  const result = validateVin(v.vin);
  return {
    id: "VIN_FORMAT",
    name: REQUIRED_CHECKLIST_LABEL.VIN_FORMAT,
    status: result.valid ? "PASS" : "BLOCK",
    detail: result.valid ? "통과" : "체크디지트 불일치",
  };
}

/** ② 소유권 이전 완료 */
function evalOwnershipTransfer(v: Vehicle): RequiredChecklistItem {
  const transferred = v.verification.ownershipTransferred;
  return {
    id: "OWNERSHIP_TRANSFER",
    name: REQUIRED_CHECKLIST_LABEL.OWNERSHIP_TRANSFER,
    status: transferred ? "PASS" : "BLOCK",
    detail: transferred ? "완료" : "이전등록 미완료",
  };
}

/** ③ 자동차 수출말소 완료 */
function evalExportCanceled(v: Vehicle): RequiredChecklistItem {
  const canceled = v.verification.exportRegistrationCanceled;
  return {
    id: "EXPORT_CANCELED",
    name: REQUIRED_CHECKLIST_LABEL.EXPORT_CANCELED,
    status: canceled ? "PASS" : "BLOCK",
    detail: canceled ? "완료" : "수출말소 미완료",
  };
}

/** ④ 압류·저당 없음 */
function evalNoLien(v: Vehicle): RequiredChecklistItem {
  const lien = v.verification.lienCheck;
  if (lien === "NONE") {
    return {
      id: "NO_LIEN",
      name: REQUIRED_CHECKLIST_LABEL.NO_LIEN,
      status: "PASS",
      detail: "조회 결과 없음",
    };
  }
  if (lien === "PENDING") {
    return {
      id: "NO_LIEN",
      name: REQUIRED_CHECKLIST_LABEL.NO_LIEN,
      status: "PENDING",
      detail: "조회 진행 중",
    };
  }
  return {
    id: "NO_LIEN",
    name: REQUIRED_CHECKLIST_LABEL.NO_LIEN,
    status: "BLOCK",
    detail: "압류·저당 발견",
  };
}

/** ⑤ 핵심 매입증빙 5종 완료 */
function evalPurchaseDocs(v: Vehicle): RequiredChecklistItem {
  const required = [
    "CONTRACT",
    "VEHICLE_REGISTRATION",
    "ID_CARD",
    "TRANSFER_RECEIPT",
    "OWNERSHIP_TRANSFER",
  ] as const;
  const have = new Set(v.purchaseDocs.map((d) => d.type));
  const got = required.filter((t) => have.has(t)).length;
  const total = required.length;
  return {
    id: "PURCHASE_DOCS_5",
    name: REQUIRED_CHECKLIST_LABEL.PURCHASE_DOCS_5,
    status: got === total ? "PASS" : "BLOCK",
    detail: `${got}/${total}`,
  };
}

/** ⑥ 수출신고필증 번호(MRN) 입력 */
function evalExportMrn(v: Vehicle): RequiredChecklistItem {
  const mrn = v.sales?.exportDeclarationNo;
  return {
    id: "EXPORT_MRN",
    name: REQUIRED_CHECKLIST_LABEL.EXPORT_MRN,
    status: mrn ? "PASS" : "BLOCK",
    detail: mrn ?? "미입력",
  };
}

/** ⑦ 매입-매출 VIN 매칭 완료 */
function evalVinMatching(v: Vehicle): RequiredChecklistItem {
  const linked = v.matching.vinLinked;
  return {
    id: "VIN_MATCHING",
    name: REQUIRED_CHECKLIST_LABEL.VIN_MATCHING,
    status: linked ? "PASS" : "BLOCK",
    detail: linked ? "매칭됨" : "VIN 매칭 미연결",
  };
}

/** ⑧ 도난 의심 건 수동 조회 완료 */
function evalTheftCheck(v: Vehicle): RequiredChecklistItem {
  const t = v.theftCheck;
  if (t.status === "NA") {
    return {
      id: "THEFT_CHECK",
      name: REQUIRED_CHECKLIST_LABEL.THEFT_CHECK,
      status: "PASS",
      detail: "N/A (의심 신호 없음)",
    };
  }
  if (t.status === "CLEARED") {
    return {
      id: "THEFT_CHECK",
      name: REQUIRED_CHECKLIST_LABEL.THEFT_CHECK,
      status: "PASS",
      detail: "경찰서 조회 완료",
    };
  }
  if (t.status === "PENDING") {
    return {
      id: "THEFT_CHECK",
      name: REQUIRED_CHECKLIST_LABEL.THEFT_CHECK,
      status: "BLOCK",
      detail: "경찰서 조회 미완료",
    };
  }
  return {
    id: "THEFT_CHECK",
    name: REQUIRED_CHECKLIST_LABEL.THEFT_CHECK,
    status: "BLOCK",
    detail: "도난 수배",
  };
}

// ─────────────────────────────────────────────────────────
// 주의 항목 평가
// ─────────────────────────────────────────────────────────

/**
 * 주의 ① 현금매입 + 영세율 수출 비대칭.
 * 본 ERP는 모든 매출이 영세율 수출이므로, 매입유형이 "개인 현금" 인지만 보면 된다.
 * (매출이 아직 미등록이면 비대칭 판정 보류)
 */
function evalCashVsZeroRate(v: Vehicle): OptionalChecklistItem {
  const isAsymmetric =
    v.purchase.purchaseType === "INDIVIDUAL_CASH" && !!v.sales;
  return {
    id: "CASH_VS_ZERO_RATE",
    name: OPTIONAL_CHECKLIST_LABEL.CASH_VS_ZERO_RATE,
    status: isAsymmetric ? "WARN" : "PASS",
    detail: isAsymmetric ? "비대칭 패턴 감지" : "정상",
  };
}

/** 주의 ② 비정상 마진 — 매출가 대비 +40% 이상 또는 -10% 이하 */
function evalAbnormalMargin(v: Vehicle): OptionalChecklistItem {
  if (!v.sales) {
    return {
      id: "ABNORMAL_MARGIN",
      name: OPTIONAL_CHECKLIST_LABEL.ABNORMAL_MARGIN,
      status: "PENDING",
      detail: "매출 미등록",
    };
  }
  const ratio = (v.sales.priceKrw - v.purchase.price) / v.purchase.price;
  const pct = Math.round(ratio * 100);
  const abnormal = ratio > 0.4 || ratio < -0.1;
  return {
    id: "ABNORMAL_MARGIN",
    name: OPTIONAL_CHECKLIST_LABEL.ABNORMAL_MARGIN,
    status: abnormal ? "WARN" : "PASS",
    detail: `${pct >= 0 ? "+" : ""}${pct}%`,
  };
}

/** 주의 ③ 증빙 품질 낮음 — Mock에선 별도 플래그가 없으므로 PASS 기본 */
function evalDocQuality(): OptionalChecklistItem {
  return {
    id: "DOC_QUALITY_LOW",
    name: OPTIONAL_CHECKLIST_LABEL.DOC_QUALITY_LOW,
    status: "PASS",
    detail: "양호",
  };
}

/** 주의 ④ 도난 확인 보강 권장 — VIN_PLATE 위조 의심 신호가 있고 신원대조는 OK인 케이스 */
function evalTheftReconfirm(v: Vehicle): OptionalChecklistItem {
  const flagged = v.theftCheck.suspicionFlags.includes("VIN_PLATE_TAMPERED");
  const cleared = v.theftCheck.status === "CLEARED";
  const recommend = flagged && cleared;
  return {
    id: "THEFT_RECONFIRM",
    name: OPTIONAL_CHECKLIST_LABEL.THEFT_RECONFIRM,
    status: recommend ? "WARN" : "PASS",
    detail: recommend ? "VIN 각인 사진 보강 권장" : "해당 없음",
  };
}

/**
 * 주의 ⑤ 의제매입세액공제 한도 임박 — 차량 단위 정보로는 판정 불가.
 * Mock에선 외부에서 주입한 분기 누적 비율(0~1)을 인자로 받아 80%↑면 WARN.
 */
function evalDeductionLimit(quarterUsageRate: number): OptionalChecklistItem {
  const pct = Math.round(quarterUsageRate * 100);
  return {
    id: "DEEMED_DEDUCTION_LIMIT",
    name: OPTIONAL_CHECKLIST_LABEL.DEEMED_DEDUCTION_LIMIT,
    status: quarterUsageRate >= 0.8 ? "WARN" : "PASS",
    detail: `${pct}%`,
  };
}

// ─────────────────────────────────────────────────────────
// 종합 채점
// ─────────────────────────────────────────────────────────

/**
 * 차량 1대를 채점해 13개 항목 + 3분류 결과를 반환.
 * @param vehicle 채점 대상 차량
 * @param quarterDeductionUsage 분기 의제공제 사용률 (0~1, 기본 0)
 */
export function scoreChecklist(
  vehicle: Vehicle,
  quarterDeductionUsage = 0,
): { checklist: VehicleChecklist; result: ChecklistResult } {
  const required: RequiredChecklistItem[] = [
    evalVinFormat(vehicle),
    evalOwnershipTransfer(vehicle),
    evalExportCanceled(vehicle),
    evalNoLien(vehicle),
    evalPurchaseDocs(vehicle),
    evalExportMrn(vehicle),
    evalVinMatching(vehicle),
    evalTheftCheck(vehicle),
  ];

  const optional: OptionalChecklistItem[] = [
    evalCashVsZeroRate(vehicle),
    evalAbnormalMargin(vehicle),
    evalDocQuality(),
    evalTheftReconfirm(vehicle),
    evalDeductionLimit(quarterDeductionUsage),
  ];

  // PENDING(검증 진행 중)도 BLOCKED로 간주 — "검증 끝날 때까지는 릴리즈 불가"
  const hasIncomplete = required.some(
    (it) => it.status === "BLOCK" || it.status === "PENDING",
  );
  const hasWarn = optional.some((it) => it.status === "WARN");

  const result: ChecklistResult = hasIncomplete
    ? "BLOCKED"
    : hasWarn
      ? "WARNING"
      : "VERIFIED";

  return {
    checklist: { required, optional },
    result,
  };
}
