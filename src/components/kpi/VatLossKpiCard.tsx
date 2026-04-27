import { Info, Wallet } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { KpiCard } from "./KpiCard";
import { KpiSparkline } from "./KpiSparkline";

type Props = {
  /** 총 부가세 손실 추정 (KRW) */
  totalKrw: number;
  /** 손실 차량 수 */
  lossCount: number;
  /** 7일 추세 (옵션) — 카드 하단 스파크라인 */
  trendData?: number[];
};

/**
 * 부가세 손실 KPI 카드 (4번째).
 * 일반 KpiCard + 우측에 계산 기준 Tooltip.
 *
 * docs/business-logic.md §4 ① "💸 예상 부가세 손실 KPI 계산 기준" 참고.
 * 계산 대상: 필수 ⑤ + 필수 ⑥ + 주의 ① + 주의 ⑤ (세무 리스크 항목 4개).
 */
export function VatLossKpiCard({ totalKrw, lossCount, trendData }: Props) {
  return (
    <KpiCard
      tone="info"
      icon={Wallet}
      label="예상 부가세 손실"
      value={totalKrw}
      formatPreset="krw"
      bottomSlot={
        trendData ? <KpiSparkline data={trendData} tone="info" /> : undefined
      }
      rightSlot={
        <Tooltip>
          <TooltipTrigger
            aria-label="부가세 손실 계산 기준"
            className="inline-flex h-5 w-5 items-center justify-center rounded text-slate-400 hover:text-slate-700"
          >
            <Info size={14} aria-hidden />
          </TooltipTrigger>
          <TooltipContent side="bottom" align="end" className="max-w-xs text-xs">
            <p className="mb-1 font-semibold">계산 기준 (세무 리스크 항목)</p>
            <ul className="space-y-0.5 leading-relaxed">
              <li>· 필수 ⑤ 매입증빙 누락 → 매입가 × 10/110</li>
              <li>· 필수 ⑥ 수출신고필증 미입력 → 매출가 × 10%</li>
              <li>· 주의 ① 비대칭 패턴 → 매출가 × 10% × 0.4</li>
              <li>· 주의 ⑤ 의제공제 한도 초과분</li>
            </ul>
            <p className="mt-1.5 text-[11px] text-slate-300">
              현재 손실 차량 {lossCount}대 합산
            </p>
          </TooltipContent>
        </Tooltip>
      }
    />
  );
}
