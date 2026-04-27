/**
 * 선적 전 체크리스트 타입 (룰 2)
 *
 * - 필수 차단 항목 8가지 (HARD BLOCK)
 * - 주의 항목 5가지 (SOFT WARN)
 * - 채점 결과는 차량의 ChecklistResult(VERIFIED/WARNING/BLOCKED)로 표현
 *
 * docs/business-logic.md §2 참고.
 */

// ─────────────────────────────────────────────────────────
// 항목 ID
// ─────────────────────────────────────────────────────────

/** 필수 차단 항목 ID — 1~8번 */
export type RequiredChecklistId =
  | "VIN_FORMAT" //         ① VIN 형식 검증
  | "OWNERSHIP_TRANSFER" // ② 소유권 이전 완료
  | "EXPORT_CANCELED" //    ③ 자동차 수출말소 완료
  | "NO_LIEN" //            ④ 압류·저당 없음
  | "PURCHASE_DOCS_5" //    ⑤ 핵심 매입증빙 5종 완료
  | "EXPORT_MRN" //         ⑥ 수출신고필증 번호 입력
  | "VIN_MATCHING" //       ⑦ 매입-매출 VIN 매칭 완료
  | "THEFT_CHECK"; //       ⑧ 도난 의심 건 수동 조회 완료

/** 주의 항목 ID — 1~5번 */
export type OptionalChecklistId =
  | "CASH_VS_ZERO_RATE" //     ① 현금매입 + 영세율 수출 패턴
  | "ABNORMAL_MARGIN" //       ② 비정상 마진
  | "DOC_QUALITY_LOW" //       ③ 증빙 품질 낮음
  | "THEFT_RECONFIRM" //       ④ 도난 확인 보강 권장
  | "DEEMED_DEDUCTION_LIMIT"; // ⑤ 의제매입세액공제 한도 임박

/** 한국어 라벨 — 차량 상세 화면에서 사용 */
export const REQUIRED_CHECKLIST_LABEL: Record<RequiredChecklistId, string> = {
  VIN_FORMAT: "VIN 형식 검증",
  OWNERSHIP_TRANSFER: "소유권 이전 완료",
  EXPORT_CANCELED: "자동차 수출말소 완료",
  NO_LIEN: "압류·저당 없음",
  PURCHASE_DOCS_5: "핵심 매입증빙 5종 완료",
  EXPORT_MRN: "수출신고필증 번호 입력",
  VIN_MATCHING: "매입-매출 VIN 매칭 완료",
  THEFT_CHECK: "도난 의심 건 수동 조회",
};

export const OPTIONAL_CHECKLIST_LABEL: Record<OptionalChecklistId, string> = {
  CASH_VS_ZERO_RATE: "현금매입 + 영세율 수출 패턴",
  ABNORMAL_MARGIN: "비정상 마진",
  DOC_QUALITY_LOW: "증빙 품질 낮음",
  THEFT_RECONFIRM: "도난 확인 보강 권장",
  DEEMED_DEDUCTION_LIMIT: "의제매입세액공제 한도 임박",
};

// ─────────────────────────────────────────────────────────
// 항목별 상태
// ─────────────────────────────────────────────────────────

/**
 * 개별 체크리스트 항목 상태.
 * - PASS: 통과 (✓)
 * - WARN: 주의 (△) — 주의 항목에서만 발생
 * - BLOCK: 차단 (✕) — 필수 항목에서만 발생
 * - NA: 해당 없음 (예: 의심 신호 없는 도난 조회)
 * - PENDING: 검증 진행 중
 */
export type ChecklistItemStatus =
  | "PASS"
  | "WARN"
  | "BLOCK"
  | "NA"
  | "PENDING";

// ─────────────────────────────────────────────────────────
// 항목 인스턴스 (차량당 13개)
// ─────────────────────────────────────────────────────────

/** 필수 항목 인스턴스 */
export type RequiredChecklistItem = {
  id: RequiredChecklistId;
  /** 한국어 라벨 (REQUIRED_CHECKLIST_LABEL[id]와 동일하지만 캐싱용) */
  name: string;
  status: ChecklistItemStatus;
  /** 통과/차단 사유 또는 입력값 (예: "12345-67-890123") */
  detail?: string;
};

/** 주의 항목 인스턴스 */
export type OptionalChecklistItem = {
  id: OptionalChecklistId;
  name: string;
  status: ChecklistItemStatus;
  detail?: string;
};

/**
 * 차량당 체크리스트 전체 (필수 8 + 주의 5).
 * 차량 상세 화면 / 승인 큐 / 매칭 그리드에서 사용.
 */
export type VehicleChecklist = {
  required: RequiredChecklistItem[]; // 항상 길이 8
  optional: OptionalChecklistItem[]; // 항상 길이 5
};
