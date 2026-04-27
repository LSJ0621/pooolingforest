/**
 * 차량 도메인 타입
 *
 * Vehicle = ERP의 핵심 엔티티.
 * VIN을 마스터키로 매입·매출·체크리스트·첨부서류·승인 이력 등 모든 정보가 묶임.
 *
 * docs/business-logic.md §6 데이터 모델 + design/02-vehicle-detail.md 참고.
 */

import type {
  ChecklistResult,
  CurrencyCode,
  MatchingStatus,
  PurchaseType,
  SalesType,
  TheftCheckStatus,
  TheftSuspicionFlag,
  VehicleStatus,
} from "./common";
import type { VehicleChecklist } from "./checklist";

// ─────────────────────────────────────────────────────────
// 첨부 서류
// ─────────────────────────────────────────────────────────

/** 매입 증빙 5종 (룰 2 필수 ⑤) */
export type PurchaseDocumentType =
  | "CONTRACT" //              매매계약서
  | "VEHICLE_REGISTRATION" //  자동차등록증
  | "ID_CARD" //               매도인 신분증
  | "TRANSFER_RECEIPT" //      이체영수증
  | "OWNERSHIP_TRANSFER"; //   이전등록 (정부 행정 결과)

/** 추가 증빙 (도난확약서·세금계산서·낙찰서 등) */
export type AdditionalDocumentType =
  | "THEFT_AFFIDAVIT" //        도난 미해당 확약서
  | "BUSINESS_LICENSE" //       사업자등록증 (매입유형이 BUSINESS인 경우)
  | "TAX_INVOICE" //            세금계산서 (BUSINESS)
  | "AUCTION_INVOICE" //        경매 낙찰서 (AUCTION)
  | "TAX_EXEMPT_RECEIPT" //     영수증 (EXEMPT_SIMPLE)
  | "POLICE_THEFT_REPORT"; //   경찰서 차적조회 결과 (의심 건)

/** 차량 사진 6장 (룰 2 매집 단계 강제) */
export type VehiclePhotoSlot =
  | "FRONT" //     ① 전면
  | "REAR" //      ② 후면
  | "LEFT" //      ③ 좌측면
  | "RIGHT" //     ④ 우측면
  | "DASHBOARD" //⑤ 계기판 (주행거리)
  | "VIN_PLATE"; //⑥ VIN 각인

/** 첨부 서류 인스턴스 */
export type AttachedDocument = {
  /** 서류 분류 (purchase/additional 구분은 부모 필드명으로) */
  type: PurchaseDocumentType | AdditionalDocumentType;
  /** Mock URL 또는 base64 (실제 파일 X) */
  url: string;
  /** 파일 크기 (byte, 옵션) */
  sizeBytes?: number;
  /** 첨부 일자 ISO */
  uploadedAt: string;
};

/** 차량 사진 인스턴스 */
export type VehiclePhoto = {
  slot: VehiclePhotoSlot;
  url: string;
  uploadedAt: string;
};

// ─────────────────────────────────────────────────────────
// 매입 정보
// ─────────────────────────────────────────────────────────

export type Purchase = {
  /** 매도인 이름 또는 사업자명 */
  vendorName: string;
  /** 매도인 연락처 (옵션) */
  vendorPhone?: string;
  /** 매도인 주소 (옵션) */
  vendorAddress?: string;
  purchaseType: PurchaseType;
  /** 매입가 (KRW) */
  price: number;
  /** 매입일 (YYYY-MM-DD) */
  purchaseDate: string;
  /** 의제매입세액공제 (자동 계산: price × 10/110, 사업자 매입은 0) */
  deemedDeduction: number;
};

// ─────────────────────────────────────────────────────────
// 매출 정보
// ─────────────────────────────────────────────────────────

export type Sales = {
  /** 바이어 코드 또는 회사명 */
  buyerCode: string;
  /** 도착국 (ISO 2자리) */
  buyerCountry: string;
  /** 도착 항구 (예: "Qingdao") */
  buyerPort?: string;
  salesType: SalesType;
  /** 외화 매출가 */
  priceForeign: number;
  /** 외화 통화 */
  foreignCurrency: CurrencyCode;
  /** 인보이스 발행일 환율 (1 외화 = N KRW) */
  fxRate: number;
  /** 환산 매출가 (KRW) */
  priceKrw: number;
  /** 수출신고필증 번호(MRN) — 미입력이면 undefined */
  exportDeclarationNo?: string;
  /** 수출신고 수리일 (YYYY-MM-DD) */
  exportDeclarationDate?: string;
  /** 영세율 적용 여부 */
  zeroRateApplied: boolean;
};

// ─────────────────────────────────────────────────────────
// 자동 검증 결과 (③ 검증·신고 확인 단계에서 시스템이 채움)
// ─────────────────────────────────────────────────────────

export type VerificationResults = {
  /** 압류·저당 자동 조회 결과 */
  lienCheck: "NONE" | "FOUND" | "PENDING";
  /** 사고/침수 이력 조회 (카히스토리) */
  accidentHistory: "NONE" | "FOUND" | "PENDING";
  /** 이전등록 완료 여부 */
  ownershipTransferred: boolean;
  /** 자동차 수출말소 완료 여부 */
  exportRegistrationCanceled: boolean;
  /** 보세구역 반입 여부 */
  bondedAreaInbounded: boolean;
};

// ─────────────────────────────────────────────────────────
// 매입-매출 매칭 (룰 3)
// ─────────────────────────────────────────────────────────

export type CrossCheckMatching = {
  status: MatchingStatus;
  /** 매입증빙 5종 첨부 개수 (0~5) */
  purchaseDocsCount: number;
  /** 수출신고필증 번호 입력 여부 */
  hasExportDeclaration: boolean;
  /** VIN 단위 매칭키 1:1 연결 여부 */
  vinLinked: boolean;
};

// ─────────────────────────────────────────────────────────
// 도난 조회 정보
// ─────────────────────────────────────────────────────────

export type TheftCheck = {
  status: TheftCheckStatus;
  /** 매집 시 발견된 의심 신호 (없으면 빈 배열) */
  suspicionFlags: TheftSuspicionFlag[];
  /** 의심 신호로 인해 수동 조회가 필요한지 (suspicionFlags.length > 0) */
  required: boolean;
};

// ─────────────────────────────────────────────────────────
// 선적 릴리즈 승인 (회계, 적입 전)
// ─────────────────────────────────────────────────────────

export type ShipmentReleaseApproval = {
  /** 승인 여부 */
  approved: boolean;
  /** 승인자 (User.id) */
  approvedBy?: string;
  /** 승인 시각 ISO */
  approvedAt?: string;
  /** 승인 시 회계가 남긴 메모 (특히 주의 필요 차량의 판단 근거) */
  note?: string;
};

// ─────────────────────────────────────────────────────────
// 적입 정보 (⑤ 단계)
// ─────────────────────────────────────────────────────────

export type LoadingInfo = {
  /** 컨테이너 번호 (11자리) */
  containerNo: string;
  /** 봉인번호 */
  sealNo?: string;
  /** 적입 슬롯 번호 (1~5) */
  slotNo?: number;
  /** 적입 사진 (전·후) */
  shoringPhotos: string[];
};

// ─────────────────────────────────────────────────────────
// 활동 내역 (감사 추적)
// ─────────────────────────────────────────────────────────

export type AuditTrailEntry = {
  /** 발생 시각 ISO */
  at: string;
  /** 행위자 (사용자 이름 또는 "system") */
  actor: string;
  /** 한 줄 설명 — 한국어 */
  action: string;
};

// ─────────────────────────────────────────────────────────
// Vehicle 메인 엔티티
// ─────────────────────────────────────────────────────────

export type Vehicle = {
  /** 차대번호 17자리 — PK */
  vin: string;
  /** 내부 표시용 ID (옵션) */
  vehicleId?: string;

  // 기본 정보
  model: string; //         예: "현대 그랜저 IG"
  year: number; //          연식 (예: 2022)
  mileageKm: number; //     주행거리
  color?: string;
  size: "SMALL" | "MEDIUM" | "LARGE";

  // 상태
  status: VehicleStatus;
  /** 체크리스트 채점 결과 (VERIFIED / WARNING / BLOCKED) */
  checklistResult: ChecklistResult;

  // 담당자
  /** 담당 영업 (사용자 이름) */
  salesRep: string;
  /** 회계 담당자 (사용자 이름) — 회계팀 내부 업무 분배 결과. 차량 관리 페이지의 담당자 컬럼·대시보드 회계 승인 대기 큐 필터의 단일 출처. */
  accountantInCharge: string;

  // 도메인 영역
  purchase: Purchase;
  sales?: Sales;
  verification: VerificationResults;
  theftCheck: TheftCheck;
  matching: CrossCheckMatching;
  checklist: VehicleChecklist;

  // 첨부
  purchaseDocs: AttachedDocument[];
  additionalDocs: AttachedDocument[];
  vehiclePhotos: VehiclePhoto[];

  // 승인·적입
  releaseApproval?: ShipmentReleaseApproval;
  loadingInfo?: LoadingInfo;

  // 메타
  /** 매집 등록 시각 ISO */
  createdAt: string;
  /** 마지막 갱신 시각 ISO */
  updatedAt: string;
  auditTrail: AuditTrailEntry[];
};
