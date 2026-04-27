import { z } from "zod";
import { validateVin } from "@/lib/vin";

// ─────────────────────────────────────────────────────────
// Step 1 — 차량 기본 정보
// ─────────────────────────────────────────────────────────

export const step1Schema = z.object({
  vin: z
    .string()
    .min(17, "VIN은 17자리여야 합니다")
    .max(17, "VIN은 17자리여야 합니다")
    .refine((v) => validateVin(v).valid, {
      message: "VIN 검증 실패 — 체크디지트 또는 금지문자 확인",
    }),
  model: z.string().min(1, "차종을 입력하세요"),
  year: z
    .number({ message: "연식을 입력하세요" })
    .min(1990)
    .max(new Date().getFullYear() + 1),
  mileageKm: z.number({ message: "주행거리를 입력하세요" }).nonnegative(),
  color: z.string().optional(),
  size: z.enum(["SMALL", "MEDIUM", "LARGE"]),
});

// ─────────────────────────────────────────────────────────
// Step 2 — 매도인 + 매입 정보
// ─────────────────────────────────────────────────────────

export const step2Schema = z.object({
  purchaseType: z.enum([
    "BUSINESS",
    "INDIVIDUAL_CASH",
    "AUCTION",
    "EXEMPT_SIMPLE",
  ]),
  vendorName: z.string().min(1, "매도인 이름을 입력하세요"),
  vendorPhone: z.string().optional(),
  vendorAddress: z.string().optional(),
  price: z.number({ message: "매입가를 입력하세요" }).positive(),
  purchaseDate: z.string().min(1, "매입일을 입력하세요"),
});

// ─────────────────────────────────────────────────────────
// Step 3 — 매입 증빙 5종
// ─────────────────────────────────────────────────────────

export const step3Schema = z.object({
  docContract: z.boolean().refine((v) => v, "매매계약서 필수"),
  docVehicleRegistration: z.boolean().refine((v) => v, "자동차등록증 필수"),
  docIdCard: z.boolean().refine((v) => v, "신분증 필수"),
  docTransferReceipt: z.boolean().refine((v) => v, "이체영수증 필수"),
  docOwnershipTransfer: z.boolean().optional(), // 정부 행정, 자동 첨부 가능
});

// ─────────────────────────────────────────────────────────
// Step 4 — 추가 증빙 + 의심 신호
// ─────────────────────────────────────────────────────────

export const step4Schema = z.object({
  theftAffidavit: z.boolean(),
  suspicionFlags: z.array(
    z.enum([
      "OWNER_MISMATCH",
      "VIN_PLATE_TAMPERED",
      "REGISTRATION_FORGED",
      "BELOW_MARKET_PRICE",
      "VENDOR_UNCOOPERATIVE",
      "FREQUENT_VENDOR",
    ]),
  ),
  policeReport: z.boolean().optional(),
});

// ─────────────────────────────────────────────────────────
// Step 5 — 차량 사진 6장
// ─────────────────────────────────────────────────────────

export const step5Schema = z.object({
  photoFront: z.boolean().refine((v) => v, "전면 사진 필수"),
  photoRear: z.boolean().refine((v) => v, "후면 사진 필수"),
  photoLeft: z.boolean().refine((v) => v, "좌측면 사진 필수"),
  photoRight: z.boolean().refine((v) => v, "우측면 사진 필수"),
  photoDashboard: z.boolean().refine((v) => v, "계기판 사진 필수"),
  photoVinPlate: z.boolean().refine((v) => v, "VIN 각인 사진 필수"),
});

// ─────────────────────────────────────────────────────────
// 전체 폼 — Step 1~5 + 추가 증빙
// ─────────────────────────────────────────────────────────

export const fullSchema = step1Schema
  .extend(step2Schema.shape)
  .extend(step3Schema.shape)
  .extend(step4Schema.shape)
  .extend(step5Schema.shape);

export type VehicleRegisterFormValues = z.infer<typeof fullSchema>;

export const DEFAULT_VALUES: Partial<VehicleRegisterFormValues> = {
  vin: "",
  model: "",
  size: "MEDIUM",
  purchaseType: "INDIVIDUAL_CASH",
  vendorName: "",
  suspicionFlags: [],
  docContract: false,
  docVehicleRegistration: false,
  docIdCard: false,
  docTransferReceipt: false,
  docOwnershipTransfer: false,
  theftAffidavit: false,
  policeReport: false,
  photoFront: false,
  photoRear: false,
  photoLeft: false,
  photoRight: false,
  photoDashboard: false,
  photoVinPlate: false,
};
