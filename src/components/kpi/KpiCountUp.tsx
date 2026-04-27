"use client";

import { formatKrw } from "@/lib/format";
import { useCountUp } from "./useCountUp";

export type KpiFormatPreset = "number" | "krw";

type Props = {
  to: number;
  /** 포맷 프리셋 — "number"는 1,234 식, "krw"는 ₩2.98억 식 */
  formatPreset?: KpiFormatPreset;
  className?: string;
};

/**
 * 0 → to 까지 카운트업하며 숫자를 표시.
 * Server → Client 경계에서 함수를 props로 전달할 수 없으므로 preset string으로 분기.
 */
export function KpiCountUp({ to, formatPreset = "number", className }: Props) {
  const value = useCountUp(to);
  const text =
    formatPreset === "krw" ? formatKrw(value) : value.toLocaleString("ko-KR");
  return (
    <span className={className} aria-label={String(to)}>
      {text}
    </span>
  );
}
