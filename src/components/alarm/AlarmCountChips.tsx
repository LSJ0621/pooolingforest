import { Info, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type Counts = {
  urgent: number;
  info: number;
};

type Props = {
  counts: Counts;
};

const CHIP_BASE =
  "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium tabular-nums";

/**
 * 알람 큐 헤더의 단계별 카운트 칩 (🔴긴급 N · 🔵정보 N).
 *
 * 알람은 2단계: 사후 차단(URGENT) + 일상 공지(INFO).
 * 검증 단계의 주의·차단은 알람이 아니라 차량 관리 페이지에서 처리한다.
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
        className={cn(CHIP_BASE, "border-sky-200 bg-sky-50 text-sky-700")}
      >
        <Info size={11} aria-hidden />
        <span>정보 {counts.info}</span>
      </span>
    </div>
  );
}
