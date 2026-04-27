import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { diffDaysFromNow, formatDday } from "@/lib/format";

type Props = {
  etd: string;
  /** 테스트용 — 기본 현재 시각 */
  today?: Date;
  className?: string;
};

/**
 * 컨테이너 출항까지 남은 일수 뱃지 (D-N).
 * D-3 이하면 빨간색 강조 (urgency).
 */
export function ContainerEtdBadge({ etd, today, className }: Props) {
  const days = diffDaysFromNow(etd, today);
  const urgent = days <= 3;
  const tone = urgent
    ? "bg-red-50 text-red-700 border-red-200"
    : "bg-slate-50 text-slate-700 border-slate-200";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold tabular-nums",
        tone,
        urgent && "motion-safe:animate-pulse",
        className,
      )}
    >
      <Clock size={11} aria-hidden />
      {formatDday(etd, today)}
    </span>
  );
}
