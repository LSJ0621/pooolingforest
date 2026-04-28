/**
 * VIN 자동 조회 결과 — 차량 상세 페이지 진입 시점에 시뮬레이션되는 외부 신호 조회.
 *
 * 차량의 검증 단계 데이터(`verification.lienCheck`, `theftCheck.status`)와는 *별도* 입니다.
 * 검증 통과한 차량이라도 사후 시점에 신규 압류·도난 등록이 들어올 수 있고, 반대로
 * 차단된 차량이라도 등기 정리·신원 재확인으로 해소될 수 있어 — "지금 시점" 결과를
 * 따로 노출합니다.
 *
 * 본 ERP는 mock 전용이라 실제 API 호출은 없으며,
 * `lib/mock/vin-lookups.ts` 의 fixture 가 시연용 시나리오를 제공합니다.
 */

export type VinLookupLienStatus = "NONE" | "FOUND" | "PENDING";
export type VinLookupTheftStatus = "CLEAR" | "WANTED" | "PENDING";

export type VinLookupResult = {
  /** 조회 대상 VIN */
  vin: string;
  /** 압류·저당 (자동차365 갱신 결과) */
  lien: {
    status: VinLookupLienStatus;
    detail: string;
  };
  /** 도난 (카히스토리·경찰청 갱신 결과) */
  theft: {
    status: VinLookupTheftStatus;
    detail: string;
  };
};
