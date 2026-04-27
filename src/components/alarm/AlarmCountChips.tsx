import { AlertTriangle, Info, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type Counts = {
  urgent: number;
  warning: number;
  info: number;
};

type Props = {
  counts: Counts;
};

const CHIP_BASE =
  "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium tabular-nums";

/**
 * 알람 큐 헤더의 단계별 카운트 칩 (🔴긴급 N · 🟡주의 N · 🔵정보 N).
 */
export function AlarmCountChips({ counts }: Props) {
  return (
    <div className="flex items-center gap-1.5">
      <span
        className={cn(
          CHIP_BASE,
          "border-red-200 bg-red-50 text-red-700",
        )}
      >
        <XCircle size={11} aria-hidden />
        <span>긴급 {counts.urgent}</span>
      </span>
      <span
        className={cn(
          CHIP_BASE,
          "border-yellow-200 bg-yellow-50 text-yellow-700",
        )}
      >
        <AlertTriangle size={11} aria-hidden />
        <span>주의 {counts.warning}</span>
      </span>
      <span
        className={cn(CHIP_BASE, "border-sky-200 bg-sky-50 text-sky-700")}
      >
        <Info size={11} aria-hidden />
        <span>정보 {counts.info}</span>
      </span>
    </div>
  );
}
