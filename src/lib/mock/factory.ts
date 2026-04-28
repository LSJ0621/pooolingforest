/**
 * Mock 데이터 빌더 헬퍼
 *
 * 차량 1대를 만들 때 반복되는 기본값을 제공해, 시나리오별 차량을
 * 5~10줄로 압축 정의 가능하게 한다.
 */

import { makeValidVin } from "@/lib/vin";
import { scoreChecklist } from "@/lib/checklist";
import type {
  AttachedDocument,
  CrossCheckMatching,
  Purchase,
  PurchaseDocumentType,
  Sales,
  TheftCheck,
  Vehicle,
  VehiclePhoto,
  VehiclePhotoSlot,
  VerificationResults,
} from "@/types";

// ─────────────────────────────────────────────────────────
// 첨부 서류 헬퍼
// ─────────────────────────────────────────────────────────

const ALL_PURCHASE_DOC_TYPES: PurchaseDocumentType[] = [
  "CONTRACT",
  "VEHICLE_REGISTRATION",
  "ID_CARD",
  "TRANSFER_RECEIPT",
  "OWNERSHIP_TRANSFER",
];

const ALL_PHOTO_SLOTS: VehiclePhotoSlot[] = [
  "FRONT",
  "REAR",
  "LEFT",
  "RIGHT",
  "DASHBOARD",
  "VIN_PLATE",
];

/** 매입증빙 문서 N종을 mock URL로 생성 */
function makePurchaseDocs(types: PurchaseDocumentType[], date: string): AttachedDocument[] {
  return types.map((type) => ({
    type,
    url: `/mock/docs/${type.toLowerCase()}.pdf`,
    sizeBytes: 250_000 + Math.floor(Math.random() * 800_000),
    uploadedAt: `${date}T09:00:00Z`,
  }));
}

/** 차량 사진 6장 풀 세트 */
function makePhotos(date: string): VehiclePhoto[] {
  return ALL_PHOTO_SLOTS.map((slot) => ({
    slot,
    url: `/mock/photos/${slot.toLowerCase()}.jpg`,
    uploadedAt: `${date}T09:30:00Z`,
  }));
}

// ─────────────────────────────────────────────────────────
// 인보이스 (C/I·P/L) 자동 생성 헬퍼
// ─────────────────────────────────────────────────────────

/** YYYY-MM-DD 에 일수 더해서 같은 형식으로 반환 */
function addDays(yyyyMmDd: string, days: number): string {
  const d = new Date(`${yyyyMmDd}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** 인보이스 번호 — `{prefix}-{YYYY}-{MM}-{VIN뒤6}` 결정론적 생성 */
function makeInvoiceNo(
  prefix: "CI" | "PL",
  invoiceDate: string,
  vin: string,
): string {
  const year = invoiceDate.slice(0, 4);
  const month = invoiceDate.slice(5, 7);
  const suffix = vin.slice(-6);
  return `${prefix}-${year}-${month}-${suffix}`;
}

/**
 * Sales 객체에 인보이스 필드를 채워 반환.
 * spec.sales 에 미리 지정한 값이 있으면 그대로 보존하고, 없는 필드만 자동 생성.
 * 인보이스 발행일은 매집일 +7일 (실무 평균 — 매입 후 1주일 내 발행).
 */
function withInvoice(sales: Sales, purchaseDate: string, vin: string): Sales {
  const invoiceDate =
    sales.commercialInvoiceDate ?? addDays(purchaseDate, 7);
  return {
    ...sales,
    commercialInvoiceNo:
      sales.commercialInvoiceNo ?? makeInvoiceNo("CI", invoiceDate, vin),
    commercialInvoiceDate: invoiceDate,
    packingListNo:
      sales.packingListNo ?? makeInvoiceNo("PL", invoiceDate, vin),
  };
}

// ─────────────────────────────────────────────────────────
// createVehicle 빌더
// ─────────────────────────────────────────────────────────

export type CreateVehicleSpec = {
  /** VIN 17자리 (9번째 자리는 자동 계산되므로 임의값 OK) */
  vinSeed: string;
  model: string;
  year: number;
  mileageKm: number;
  size: Vehicle["size"];
  color?: string;
  status: Vehicle["status"];
  salesRep: string;
  /** 회계 담당자 (옵션) — 미지정 시 mockVehicles 의 분배 매핑이 덮어씀 */
  accountantInCharge?: string;
  purchase: Purchase;
  sales?: Sales;
  /** 첨부된 매입증빙 종류 (지정 안 하면 5종 모두) */
  purchaseDocTypes?: PurchaseDocumentType[];
  /** 검증 결과 (옵션. 일부만 지정해도 됨) */
  verification?: Partial<VerificationResults>;
  /** 도난 검증 (옵션) */
  theftCheck?: Partial<TheftCheck>;
  /** 매칭 (옵션) */
  matching?: Partial<CrossCheckMatching>;
  /** 분기 의제공제 사용률 (주의 ⑤ 채점용) */
  quarterDeductionUsage?: number;
};

/**
 * 차량 객체 생성 + 자동 채점.
 * 빌더가 설정한 데이터로 13개 체크리스트를 채점하고 결과(VERIFIED/WARNING/BLOCKED)를 채워 반환.
 */
export function createVehicle(spec: CreateVehicleSpec): Vehicle {
  const vin = makeValidVin(spec.vinSeed);
  const purchaseDate = spec.purchase.purchaseDate;

  const purchaseDocTypes = spec.purchaseDocTypes ?? ALL_PURCHASE_DOC_TYPES;
  const purchaseDocs = makePurchaseDocs(purchaseDocTypes, purchaseDate);

  const verification: VerificationResults = {
    lienCheck: "NONE",
    accidentHistory: "NONE",
    ownershipTransferred: true,
    exportRegistrationCanceled: true,
    bondedAreaInbounded: true,
    ...spec.verification,
  };

  const theftCheck: TheftCheck = {
    status: "NA",
    suspicionFlags: [],
    required: false,
    ...spec.theftCheck,
  };

  const matching: CrossCheckMatching = {
    status: "OK",
    purchaseDocsCount: purchaseDocs.length,
    hasExportDeclaration: !!spec.sales?.exportDeclarationNo,
    vinLinked: true,
    ...spec.matching,
  };

  // 매출 등록된 차량은 인보이스(C/I)·패킹리스트(P/L)도 자동 생성.
  // spec.sales 에 미리 지정한 값이 있으면 그대로 사용.
  const sales: Sales | undefined = spec.sales
    ? withInvoice(spec.sales, purchaseDate, vin)
    : undefined;

  // raw vehicle (체크리스트 placeholder)
  const draft: Vehicle = {
    vin,
    model: spec.model,
    year: spec.year,
    mileageKm: spec.mileageKm,
    color: spec.color,
    size: spec.size,
    status: spec.status,
    checklistResult: "VERIFIED", // 채점 후 덮어씀
    salesRep: spec.salesRep,
    accountantInCharge: spec.accountantInCharge ?? "미배정", // mockVehicles 의 ACCOUNTANT_ASSIGNMENTS 매핑이 최종 덮어씀
    purchase: spec.purchase,
    sales,
    verification,
    theftCheck,
    matching,
    checklist: { required: [], optional: [] },
    purchaseDocs,
    additionalDocs: [],
    vehiclePhotos: makePhotos(purchaseDate),
    createdAt: `${purchaseDate}T09:00:00Z`,
    updatedAt: `${purchaseDate}T11:00:00Z`,
    auditTrail: [
      { at: `${purchaseDate}T09:00:00Z`, actor: spec.salesRep, action: "매집 등록 완료" },
      { at: `${purchaseDate}T09:18:00Z`, actor: "system", action: "자동 검증 시작" },
    ],
  };

  // 자동 채점
  const { checklist, result } = scoreChecklist(draft, spec.quarterDeductionUsage);

  // 매칭 상태도 채점 결과 반영
  const refinedMatching: CrossCheckMatching = {
    ...matching,
    status:
      result === "BLOCKED"
        ? matching.purchaseDocsCount < 5 || !matching.hasExportDeclaration || !matching.vinLinked
          ? "BROKEN"
          : matching.status
        : result === "WARNING"
          ? "WARN"
          : "OK",
  };

  return {
    ...draft,
    checklist,
    checklistResult: result,
    matching: refinedMatching,
  };
}
