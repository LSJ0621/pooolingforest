/**
 * Mock VIN 자동 조회 결과
 *
 * 차량 상세 페이지 진입 시 1.5초 시뮬레이션 후 노출되는 "지금 시점" 외부 신호.
 * 차량의 검증 단계 결과(`verification.lienCheck`)와는 *분리* 되어 있다 —
 * 검증 통과한 차량이라도 사후 신규 압류·도난이 잡히고, 차단된 차량이라도
 * 등기 정리·신원 재확인으로 정상화될 수 있는 시나리오를 보여주기 위함.
 *
 * docs/research.md §3 (압류·도난 인프라 비대칭) 참고.
 */

import type { VinLookupResult } from "@/types";
import { mockVehicles } from "./vehicles";

// 시연 대상 VIN 추출 — vehicle 데이터의 status / checklistResult 와 의도적으로 어긋난
// "지금 시점" 결과를 보여주기 위해 인덱스로 골라 매핑.
const POST_APPROVED_VINS = mockVehicles
  .filter((v) => v.status === "SEAL_CONFIRMED" || v.status === "LOADED")
  .map((v) => v.vin);

const BLOCKED_VINS = mockVehicles
  .filter((v) => v.checklistResult === "BLOCKED")
  .map((v) => v.vin);

const WARNING_VINS = mockVehicles
  .filter((v) => v.checklistResult === "WARNING")
  .map((v) => v.vin);

const overrides: Record<string, Omit<VinLookupResult, "vin">> = {
  // ─── 사후 차단 시나리오 — 검증 통과 차량인데 지금 시점 압류·도난 발견 ───
  // (alarms.ts 의 alm-001/002 와 동일 차량을 사용해 알림→상세 진입 흐름이 일관됨)
  [POST_APPROVED_VINS[0] ?? ""]: {
    lien: {
      status: "FOUND",
      detail: "신규 압류 등기 발견 — 자동차365 갱신 결과 (2026-04-27)",
    },
    theft: { status: "CLEAR", detail: "도난 의심 신호 없음" },
  },
  [POST_APPROVED_VINS[1] ?? ""]: {
    lien: { status: "NONE", detail: "조회 결과 없음" },
    theft: {
      status: "WANTED",
      detail: "도난 수배 등록 — 카히스토리 갱신 결과 (2026-04-27)",
    },
  },
  [POST_APPROVED_VINS[2] ?? ""]: {
    lien: {
      status: "FOUND",
      detail: "체납 과태료 압류 신규 등기 (2026-04-26)",
    },
    theft: {
      status: "WANTED",
      detail: "도난 수배 등록 (2026-04-26)",
    },
  },

  // ─── 차단 해소 시나리오 — 차단 상태였는데 지금 시점 정상으로 풀림 ───
  [BLOCKED_VINS[0] ?? ""]: {
    lien: {
      status: "NONE",
      detail: "압류 해제 확인 — 매도인 체납 정리 후 등기 변경 (2026-04-27)",
    },
    theft: { status: "CLEAR", detail: "도난 의심 신호 없음" },
  },
  [BLOCKED_VINS[1] ?? ""]: {
    lien: { status: "NONE", detail: "조회 결과 없음" },
    theft: {
      status: "CLEAR",
      detail: "경찰서 차적조회 회신 결과 이상 없음 (2026-04-27)",
    },
  },

  // ─── 진행 중 시나리오 — 회신 대기 ───
  [WARNING_VINS[0] ?? ""]: {
    lien: { status: "PENDING", detail: "자동차365 일괄 조회 대기열 (15분 내 갱신)" },
    theft: { status: "CLEAR", detail: "도난 의심 신호 없음" },
  },
};

/** Fallback — override 없으면 정상 (NONE / CLEAR) 결과 반환 */
const DEFAULT_LOOKUP: Omit<VinLookupResult, "vin"> = {
  lien: { status: "NONE", detail: "조회 결과 없음" },
  theft: { status: "CLEAR", detail: "도난 의심 신호 없음" },
};

/** VIN 으로 자동 조회 결과 가져오기 (시뮬레이션용 mock) */
export function getVinLookup(vin: string): VinLookupResult {
  const override = overrides[vin] ?? DEFAULT_LOOKUP;
  return { vin, ...override };
}
