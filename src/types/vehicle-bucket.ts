/**
 * 차량 5종 분류 (Bucket)
 *
 * 차량 관리(`/vehicles`) 페이지의 단일 필터 축.
 * VehicleStatus(6단계)와 ChecklistResult(3단계)의 조합으로 도출되는 사용자 친화 분류.
 *
 * | bucket    | 의미                            | 매핑                                |
 * |-----------|---------------------------------|-------------------------------------|
 * | sold      | 판매 완료                        | SEAL_CONFIRMED                      |
 * | approved  | 판매 가능 (회계 승인 끝)         | LOADED                              |
 * | verified  | 승인 대기 — 검증 완료            | PENDING_RELEASE + VERIFIED          |
 * | warning   | 승인 대기 — 주의                 | PENDING_RELEASE + WARNING           |
 * | blocked   | 승인 대기 — 차단                 | VERIFYING + BLOCKED                 |
 */

export type VehicleBucket =
  | "sold"
  | "approved"
  | "verified"
  | "warning"
  | "blocked";

export const VEHICLE_BUCKET_LABEL: Record<VehicleBucket, string> = {
  sold: "판매 완료",
  approved: "판매 가능",
  verified: "검증 완료",
  warning: "주의",
  blocked: "차단",
};

/** 표시 순서 (필터 칩 좌→우, 테이블 정렬 우선순) */
export const VEHICLE_BUCKET_ORDER: VehicleBucket[] = [
  "sold",
  "approved",
  "verified",
  "warning",
  "blocked",
];
