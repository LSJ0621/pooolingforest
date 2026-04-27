import { ArrowDown, ArrowUp, Minus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Props = {
  /** 어제 대비 변화량. 양수=증가, 음수=감소, 0=유지 */
  delta: number;
  /**
   * true 일 때 색상 의미를 반전.
   * 예: "차단" KPI에서는 +가 나쁜 신호이므로 빨간색으로 표시.
   */
  invertColor?: boolean;
  className?: string;
};

/**
 * KPI 변화량 뱃지 (어제 대비 +5 / -2 등).
 * docs/design/01-main-dashboard.md §④ KPI 4종.
 */
export function KpiDeltaBadge({ delta, invertColor, className }: Props) {
  if (delta === 0) {
    return (
      <Badge
        variant="outline"
        className={cn(
          "h-5 gap-0.5 border-slate-200 bg-slate-50 px-1.5 text-[11px] font-medium text-slate-500",
          className,
        )}
      >
        <Minus size={10} aria-hidden />
        <span>0</span>
      </Badge>
    );
  }

  const positive = delta > 0;
  // 기본: 증가=green / 감소=red. invertColor=true 면 반대.
  const isGoodChange = invertColor ? !positive : positive;
  const tone = isGoodChange
    ? "bg-green-50 text-green-700 border-green-200"
    : "bg-red-50 text-red-700 border-red-200";

  const Icon = positive ? ArrowUp : ArrowDown;

  return (
    <Badge
      variant="outline"
      className={cn(
        "h-5 gap-0.5 px-1.5 text-[11px] font-medium tabular-nums",
        tone,
        className,
      )}
    >
      <Icon size={10} aria-hidden />
      <span>{Math.abs(delta)}</span>
    </Badge>
  );
}
