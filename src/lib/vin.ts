/**
 * VIN(차대번호) 검증 로직
 *
 * - 17자리 길이 + 금지문자(I·O·Q) 검사
 * - 9번째 자리 체크디지트 검증 (ISO 3779)
 * - WMI(앞 3자리) 디코딩 → 제조사·국가 추정
 *
 * docs/research.md §2 참고.
 */

// ─────────────────────────────────────────────────────────
// 타입
// ─────────────────────────────────────────────────────────

export type VinValidationResult =
  | { valid: true; vin: string; wmi: string; make: string; country: string }
  | { valid: false; reason: VinErrorReason; vin: string };

export type VinErrorReason =
  | "WRONG_LENGTH" //         17자리가 아님
  | "FORBIDDEN_CHAR" //       I·O·Q 포함
  | "INVALID_CHAR" //         변환표에 없는 문자
  | "CHECK_DIGIT_FAIL"; //    9번째 자리 체크디지트 불일치

// ─────────────────────────────────────────────────────────
// 체크디지트 알고리즘 (ISO 3779)
// ─────────────────────────────────────────────────────────

/** 글자 → 숫자 변환표 */
const TRANSLITERATION: Record<string, number> = {
  A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7, H: 8,
  J: 1, K: 2, L: 3, M: 4, N: 5, P: 7, R: 9,
  S: 2, T: 3, U: 4, V: 5, W: 6, X: 7, Y: 8, Z: 9,
  "0": 0, "1": 1, "2": 2, "3": 3, "4": 4,
  "5": 5, "6": 6, "7": 7, "8": 8, "9": 9,
};

/** 자리별 가중치 (9번째 = 체크디지트 자신, 가중치 0) */
const WEIGHTS = [8, 7, 6, 5, 4, 3, 2, 10, 0, 9, 8, 7, 6, 5, 4, 3, 2];

/** 금지 문자 */
const FORBIDDEN = new Set(["I", "O", "Q"]);

// ─────────────────────────────────────────────────────────
// WMI(World Manufacturer Identifier) 디코딩
// ─────────────────────────────────────────────────────────

/**
 * WMI 앞 3자리로 제조사·국가 추정.
 * 한국 주력 제조사 + 자주 보이는 수입차 위주로 정의.
 * 매핑에 없으면 "Unknown".
 */
const WMI_MAP: Record<string, { make: string; country: string }> = {
  KMH: { make: "현대", country: "한국" },
  KMF: { make: "현대", country: "한국" },
  KNA: { make: "기아", country: "한국" },
  KND: { make: "기아", country: "한국" },
  KNH: { make: "기아", country: "한국" },
  KLA: { make: "GM 한국", country: "한국" },
  KL5: { make: "GM 한국", country: "한국" },
  KPB: { make: "KGM(쌍용)", country: "한국" },
  KPT: { make: "KGM(쌍용)", country: "한국" },
  WBA: { make: "BMW", country: "독일" },
  WBS: { make: "BMW M", country: "독일" },
  WDB: { make: "Mercedes-Benz", country: "독일" },
  WDD: { make: "Mercedes-Benz", country: "독일" },
  WAU: { make: "Audi", country: "독일" },
  WVW: { make: "Volkswagen", country: "독일" },
  JHM: { make: "Honda", country: "일본" },
  JTD: { make: "Toyota", country: "일본" },
  JN1: { make: "Nissan", country: "일본" },
  "1HG": { make: "Honda", country: "미국" },
  "1FA": { make: "Ford", country: "미국" },
};

// ─────────────────────────────────────────────────────────
// 메인 검증 함수
// ─────────────────────────────────────────────────────────

/**
 * VIN 17자리를 검증한다.
 * @param raw 입력 문자열 (대소문자 무관, 공백 허용)
 */
export function validateVin(raw: string): VinValidationResult {
  const vin = raw.trim().toUpperCase();

  if (vin.length !== 17) {
    return { valid: false, reason: "WRONG_LENGTH", vin };
  }

  // 금지 문자 검사
  for (const ch of vin) {
    if (FORBIDDEN.has(ch)) {
      return { valid: false, reason: "FORBIDDEN_CHAR", vin };
    }
  }

  // 가중합 계산
  let sum = 0;
  for (let i = 0; i < 17; i++) {
    const ch = vin[i];
    const value = TRANSLITERATION[ch];
    if (value === undefined) {
      return { valid: false, reason: "INVALID_CHAR", vin };
    }
    sum += value * WEIGHTS[i];
  }

  // 체크디지트 비교
  const remainder = sum % 11;
  const expected = remainder === 10 ? "X" : String(remainder);
  if (vin[8] !== expected) {
    return { valid: false, reason: "CHECK_DIGIT_FAIL", vin };
  }

  // WMI 디코딩
  const wmi = vin.slice(0, 3);
  const wmiInfo = WMI_MAP[wmi] ?? { make: "Unknown", country: "Unknown" };

  return {
    valid: true,
    vin,
    wmi,
    make: wmiInfo.make,
    country: wmiInfo.country,
  };
}

/** 검증 실패 사유의 한국어 메시지 */
export const VIN_ERROR_MESSAGE: Record<VinErrorReason, string> = {
  WRONG_LENGTH: "VIN은 17자리여야 합니다",
  FORBIDDEN_CHAR: "I, O, Q는 VIN에 사용할 수 없습니다",
  INVALID_CHAR: "VIN에 허용되지 않은 문자가 포함되었습니다",
  CHECK_DIGIT_FAIL: "9번째 체크디지트가 일치하지 않습니다 — 입력을 다시 확인하세요",
};

// ─────────────────────────────────────────────────────────
// Mock 데이터 생성용 헬퍼 — 9번째 체크디지트를 자동 계산해 valid VIN 생성
// ─────────────────────────────────────────────────────────

/**
 * 17자리 임의 문자열을 받아 9번째 자리 체크디지트를 알맞게 채워 valid VIN 반환.
 *
 * 사용 편의를 위해 입력에 포함된 `_` 는 valid placeholder로 인식해 `0` 으로 변환한다.
 * (mock seed에서 "여기는 채울 자리" 표시용으로 사용)
 *
 * @param seed 17자리 — 9번째 자리(index 8)는 어떤 문자든 자동으로 체크디지트로 덮어씀
 * @throws 17자리가 아니거나 금지·허용 외 문자가 있으면 에러
 */
export function makeValidVin(seed: string): string {
  const upper = seed.toUpperCase();
  const chars = upper.split("").map((ch) => (ch === "_" ? "0" : ch));
  if (chars.length !== 17) {
    throw new Error(`makeValidVin: 17자리 입력 필요 (받음: ${chars.length})`);
  }
  // 9번째 자리(index 8)는 임시로 0 처리 (가중치 0이라 합계 영향 없음)
  chars[8] = "0";

  let sum = 0;
  for (let i = 0; i < 17; i++) {
    const ch = chars[i];
    if (FORBIDDEN.has(ch)) {
      throw new Error(`makeValidVin: 금지 문자 ${ch}`);
    }
    const v = TRANSLITERATION[ch];
    if (v === undefined) {
      throw new Error(`makeValidVin: 허용되지 않은 문자 ${ch}`);
    }
    sum += v * WEIGHTS[i];
  }
  const remainder = sum % 11;
  chars[8] = remainder === 10 ? "X" : String(remainder);
  return chars.join("");
}
