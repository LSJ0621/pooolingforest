/**
 * 컨테이너 도메인 타입
 *
 * 40ft 컨테이너 1개에 5~6대 차량을 편성한다.
 * 본 ERP 범위는 "회계 릴리즈 승인" 까지로, 슬롯 상태는 편성·릴리즈 대기·차단·빈슬롯으로 표현.
 * 1대가 차단되면 검증 완료 재고에서 대체 차량을 추천한다.
 *
 * docs/design/04-container.md 참고.
 */

import type { ContainerSize } from "./common";

// ─────────────────────────────────────────────────────────
// 편성 슬롯 (5칸 또는 6칸)
// ─────────────────────────────────────────────────────────

/** 슬롯 상태 — 컨테이너 위젯의 시각화에 사용 */
export type ContainerSlotStatus =
  | "RELEASED" //  ✅ 회계 릴리즈 승인 완료, 적입 가능
  | "PENDING" //   ⏳ 검증 완료, 회계 승인 대기 중
  | "BLOCKED" //   ❌ 차단 (압류 등 — 릴리즈 불가)
  | "EMPTY"; //    빈 슬롯 (편성 대기)

export type ContainerSlot = {
  /** 슬롯 번호 (1~5 또는 1~6) */
  slotNo: number;
  /** 편성된 차량 VIN — EMPTY인 경우 undefined */
  vin?: string;
  status: ContainerSlotStatus;
  /** 차단 사유 (한국어, BLOCKED인 경우만) */
  blockReason?: string;
};

// ─────────────────────────────────────────────────────────
// 대체 차량 추천 (룰 4 컨테이너 위젯)
// ─────────────────────────────────────────────────────────

export type RecommendedReplacement = {
  /** 추천 우선순위 (1=최우선) */
  rank: number;
  /** 후보 차량 VIN */
  vin: string;
  /** 표시용 차종 */
  model: string;
  size: ContainerSize;
  /** 매입가 (KRW) */
  purchasePrice: number;
  /** 검증 완료일 */
  verifiedAt: string;
};

// ─────────────────────────────────────────────────────────
// Container 메인 엔티티
// ─────────────────────────────────────────────────────────

export type Container = {
  /** 내부 ID (예: "ctn-001") */
  id: string;
  /** ISO 컨테이너 번호 11자리 (예: "KKFU1234567") */
  containerNo: string;

  /** 목적지 국가 (ISO 2자리) */
  destinationCountry: string;
  /** 도착 항구명 (예: "Qingdao") */
  destinationPort: string;
  /** 한국어 표시 (예: "중국 청도") */
  destinationLabel: string;

  /** 출항 예정일 (YYYY-MM-DD) */
  etd: string;
  /** 컨테이너 사이즈 (40ft 기준 편성 가능 대수) */
  capacity: number;

  /** 편성 슬롯 (capacity만큼) */
  slots: ContainerSlot[];

  /** 차단 슬롯이 있을 때 대체 추천 (최대 5개) */
  recommendedReplacements: RecommendedReplacement[];

  /** 메타 */
  createdAt: string;
  updatedAt: string;
};
