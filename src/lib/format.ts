/**
 * 포맷터 모음 — 한국어 / 통화 / 날짜 / VIN / 상대 시간
 *
 * 본 ERP 전체에서 공통 사용. 화면에 표시되는 모든 숫자·날짜는 본 헬퍼로 통일한다.
 */

import { differenceInDays, formatDistanceToNow, parseISO } from "date-fns";
import { ko } from "date-fns/locale";

const KRW = new Intl.NumberFormat("ko-KR");
const USD = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

// ─────────────────────────────────────────────────────────
// 통화 — KRW
// ─────────────────────────────────────────────────────────

/**
 * KRW 금액을 한국식 한글 단위로 압축 포맷.
 *  1,100만 / 2.98억 / 8,400만 / 800
 */
export function formatKrw(value: number): string {
  if (value >= 100_000_000) {
    const eok = value / 100_000_000;
    return `₩${eok.toFixed(2)}억`;
  }
  if (value >= 10_000) {
    const man = Math.floor(value / 10_000);
    return `₩${KRW.format(man)}만`;
  }
  return `₩${KRW.format(value)}`;
}

/** 정확한 KRW 금액 (콤마 구분, 만 단위 압축 X) */
export function formatKrwExact(value: number): string {
  return `₩${KRW.format(value)}`;
}

// ─────────────────────────────────────────────────────────
// 통화 — USD
// ─────────────────────────────────────────────────────────

export function formatUsd(value: number): string {
  return USD.format(value);
}

// ─────────────────────────────────────────────────────────
// VIN
// ─────────────────────────────────────────────────────────

/**
 * VIN 17자리.
 * @param short true면 앞 4자 + ... + 뒤 4자로 축약
 */
export function formatVin(vin: string, short = false): string {
  if (!short) return vin;
  if (vin.length <= 12) return vin;
  return `${vin.slice(0, 4)}…${vin.slice(-4)}`;
}

// ─────────────────────────────────────────────────────────
// 날짜
// ─────────────────────────────────────────────────────────

/** "2026-04-15" → "2026.04.15" */
export function formatDate(iso: string): string {
  const d = iso.includes("T") ? parseISO(iso) : parseISO(`${iso}T00:00:00Z`);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}.${mm}.${dd}`;
}

/** ETD까지 남은 일수: "D-3", "D-Day", "D+5" */
export function formatDday(etdIso: string, today = new Date()): string {
  const etd = etdIso.includes("T") ? parseISO(etdIso) : parseISO(`${etdIso}T00:00:00Z`);
  const days = differenceInDays(etd, today);
  if (days === 0) return "D-Day";
  return days > 0 ? `D-${days}` : `D+${Math.abs(days)}`;
}

/** 출항까지 남은 일수 (정수) */
export function diffDaysFromNow(etdIso: string, today = new Date()): number {
  const etd = etdIso.includes("T") ? parseISO(etdIso) : parseISO(`${etdIso}T00:00:00Z`);
  return differenceInDays(etd, today);
}

/** "2분 전" / "1시간 전" / "어제" */
export function formatRelativeTime(iso: string): string {
  return formatDistanceToNow(parseISO(iso), { addSuffix: true, locale: ko });
}

// ─────────────────────────────────────────────────────────
// 비율
// ─────────────────────────────────────────────────────────

/** 0.18 → "+18%", -0.05 → "-5%" */
export function formatPercent(ratio: number, withSign = true): string {
  const pct = Math.round(ratio * 100);
  if (!withSign) return `${pct}%`;
  return pct >= 0 ? `+${pct}%` : `${pct}%`;
}
