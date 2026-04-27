/**
 * 공통 도메인 enum (union type)
 *
 * 본 ERP 전체에서 일관 사용하는 분류·상태 값 정의.
 * 새 카테고리가 생기면 이 파일에 먼저 추가하고, 컴포넌트·Mock 데이터에서 import.
 */

// ─────────────────────────────────────────────────────────
// 차량 상태 머신 (룰 1, 6단계)
// ─────────────────────────────────────────────────────────

/**
 * 차량 상태 — 룰 1 차량 상태 머신의 6단계.
 * docs/business-logic.md §1 참고.
 */
export type VehicleStatus =
  | "DRAFT" //          ① 매집 초안 (영업이 카드만 생성)
  | "COLLECTING" //     ② 증빙 수집 (5종 + 추가 증빙)
  | "VERIFYING" //      ③ 검증·신고 확인 (자동 검증 + 보세구역 + 수출신고)
  | "PENDING_RELEASE" //④ 선적 릴리즈 승인 대기 (회계 도장 대기)
  | "LOADED" //         ⑤ 적입 (컨테이너 쇼링 완료)
  | "SEAL_CONFIRMED"; // ⑥ 봉인 확인 (본 ERP 범위 끝)

/** 상태 한국어 라벨 */
export const VEHICLE_STATUS_LABEL: Record<VehicleStatus, string> = {
  DRAFT: "매집 초안",
  COLLECTING: "증빙 수집",
  VERIFYING: "검증·신고 확인",
  PENDING_RELEASE: "회계 승인 대기",
  LOADED: "판매 가능",
  SEAL_CONFIRMED: "판매 완료",
};

// ─────────────────────────────────────────────────────────
// 차량 상태 3분류 (룰 2 채점 결과)
// ─────────────────────────────────────────────────────────

/**
 * 체크리스트 채점 결과 — 룰 2의 3분류.
 * 대시보드·차량 카드·승인 큐 전 영역에서 일관 사용.
 */
export type ChecklistResult = "VERIFIED" | "WARNING" | "BLOCKED";

/** 3분류 한국어 라벨 */
export const CHECKLIST_RESULT_LABEL: Record<ChecklistResult, string> = {
  VERIFIED: "검증 완료",
  WARNING: "주의 필요",
  BLOCKED: "차단",
};

// ─────────────────────────────────────────────────────────
// 매입 유형 (research.md §1 매입 유형 4가지)
// ─────────────────────────────────────────────────────────

export type PurchaseType =
  | "BUSINESS" //         사업자(딜러·매매상사) — 세금계산서 매입
  | "INDIVIDUAL_CASH" //  개인 현금 — 의제매입세액공제
  | "AUCTION" //          경매장 매입
  | "EXEMPT_SIMPLE"; //   면세·간이 사업자 — 영수증

export const PURCHASE_TYPE_LABEL: Record<PurchaseType, string> = {
  BUSINESS: "사업자",
  INDIVIDUAL_CASH: "개인 현금",
  AUCTION: "경매",
  EXEMPT_SIMPLE: "면세·간이",
};

// ─────────────────────────────────────────────────────────
// 매출 유형
// ─────────────────────────────────────────────────────────

export type SalesType =
  | "ZERO_RATE_EXPORT" // 영세율 수출 (본 ERP의 기본)
  | "DOMESTIC_TAX"; //   국내 과세 거래 (예외 케이스)

export const SALES_TYPE_LABEL: Record<SalesType, string> = {
  ZERO_RATE_EXPORT: "영세율 수출",
  DOMESTIC_TAX: "국내 과세",
};

// ─────────────────────────────────────────────────────────
// 컨테이너 사이즈 (적재 분류)
// ─────────────────────────────────────────────────────────

export type ContainerSize =
  | "SMALL" //  소형·준중형
  | "MEDIUM" // 중형·SUV
  | "LARGE"; // 대형·픽업

export const CONTAINER_SIZE_LABEL: Record<ContainerSize, string> = {
  SMALL: "Small",
  MEDIUM: "Medium",
  LARGE: "Large",
};

// ─────────────────────────────────────────────────────────
// 알람 단계 (룰 4 회계 대시보드 알람 큐)
// ─────────────────────────────────────────────────────────

/**
 * 알람 단계 (3종).
 * - URGENT: 사후 차단 시나리오 — 이미 통과한 차량이 사후 압류·도난·문서위조 등으로
 *           자동 차단된 케이스. 회계 팀장이 즉시 영업·관세사에 통보해야 함.
 * - SALES: 영업팀 긴급요청 — 선적 일정 단축·고객 변경 등 영업이 회계에 빠른
 *          처리 또는 확인을 요청하는 케이스. 차단 사유가 아니므로 "주의"(노란색) 톤.
 * - INFO: 일상 공지·시간 알림 (외부감사 D-N, 부가세 신고 D-N 등)
 *
 * 이전의 WARNING 단계는 차량 관리 페이지의 "주의" bucket 으로 흡수됨 — 회계가
 * 일상적으로 차량 리스트에서 처리하므로 알람으로 따로 띄우지 않는다.
 */
export type AlarmLevel = "URGENT" | "SALES" | "INFO";

export const ALARM_LEVEL_LABEL: Record<AlarmLevel, string> = {
  URGENT: "긴급",
  SALES: "영업팀",
  INFO: "정보",
};

// ─────────────────────────────────────────────────────────
// 사용자 역할
// ─────────────────────────────────────────────────────────

export type UserRole =
  | "ACCOUNTING" // 회계 (메인 사용자)
  | "SALES" //      영업 (총괄 + 담당자)
  | "CUSTOMS" //    관세사
  | "LOGISTICS"; // 물류

export const USER_ROLE_LABEL: Record<UserRole, string> = {
  ACCOUNTING: "회계",
  SALES: "영업",
  CUSTOMS: "관세사",
  LOGISTICS: "물류",
};

// ─────────────────────────────────────────────────────────
// 도난 수동 조회 결과 (룰 2 필수 ⑧ 보조 룰)
// ─────────────────────────────────────────────────────────

/**
 * 도난 의심 건 수동 조회 결과.
 * 의심 신호가 없으면 NA로 자동 통과, 있으면 PENDING → CLEARED 또는 SUSPECT.
 */
export type TheftCheckStatus =
  | "NA" //       의심 신호 없음 → 자동 통과
  | "PENDING" //  의심 신호 있음, 경찰서 조회 미완료
  | "CLEARED" //  의심 신호 있음, 경찰서 조회 결과 "이상 없음"
  | "SUSPECT"; // 의심 신호 있음, 경찰서 조회 결과 "도난 수배"

export const THEFT_CHECK_STATUS_LABEL: Record<TheftCheckStatus, string> = {
  NA: "해당 없음",
  PENDING: "조회 진행 중",
  CLEARED: "조회 완료",
  SUSPECT: "도난 수배",
};

/**
 * 도난 의심 신호 (6가지) — 1개라도 발견되면 수동 조회 강제.
 * docs/business-logic.md §2 도난 수동 조회 대상 판정 룰.
 */
export type TheftSuspicionFlag =
  | "OWNER_MISMATCH" //         매도인 신원 ↔ 등록증 명의 불일치
  | "VIN_PLATE_TAMPERED" //     VIN 각인 위조 흔적
  | "REGISTRATION_FORGED" //    자동차등록증 위조 의심
  | "BELOW_MARKET_PRICE" //     매입가 시세 대비 30% 이상 낮음
  | "VENDOR_UNCOOPERATIVE" //   매도인 신원 확인·서명 거부
  | "FREQUENT_VENDOR"; //       동일 매도인 30일 내 3대 이상 매도

export const THEFT_SUSPICION_FLAG_LABEL: Record<TheftSuspicionFlag, string> = {
  OWNER_MISMATCH: "매도인 신원 ↔ 등록증 명의 불일치",
  VIN_PLATE_TAMPERED: "VIN 각인 위조 흔적",
  REGISTRATION_FORGED: "자동차등록증 위조 의심",
  BELOW_MARKET_PRICE: "시세 대비 30% 이상 낮음",
  VENDOR_UNCOOPERATIVE: "매도인 신원 확인 거부",
  FREQUENT_VENDOR: "동일 매도인 30일 내 3대 이상 매도",
};

// ─────────────────────────────────────────────────────────
// 매입-매출 매칭 상태
// ─────────────────────────────────────────────────────────

export type MatchingStatus =
  | "OK" //       🟢 정상 매칭
  | "WARN" //     🟡 비대칭 패턴 등 회계 확인 필요
  | "BROKEN"; //  🔴 핵심 매칭 누락 (증빙 5종 / MRN / VIN 매칭)

export const MATCHING_STATUS_LABEL: Record<MatchingStatus, string> = {
  OK: "정상",
  WARN: "주의",
  BROKEN: "끊김",
};

// ─────────────────────────────────────────────────────────
// 통화 코드 (외화 매출용)
// ─────────────────────────────────────────────────────────

export type CurrencyCode = "KRW" | "USD" | "EUR" | "JPY" | "CNY";
