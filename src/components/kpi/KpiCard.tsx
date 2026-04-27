import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { toneBorderLeft, toneText, type StatusTone } from "@/lib/status";
import { KpiCountUp, type KpiFormatPreset } from "./KpiCountUp";
import { KpiDeltaBadge } from "./KpiDeltaBadge";

type Props = {
  tone: StatusTone;
  icon: LucideIcon;
  label: string;
  /** 표시할 숫자 — 카운트업 적용 */
  value: number;
  /** 단위 접미사 (예: "대") — 카운트업 숫자 우측에 붙음 */
  suffix?: string;
  /** 카운트업 포맷 프리셋 — number(콤마) / krw(₩2.98억) */
  formatPreset?: KpiFormatPreset;
  /** 어제 대비 변화량 (옵션) */
  delta?: number;
  /** delta 색상 의미 반전 (예: 차단 KPI는 +가 빨강) */
  invertDeltaColor?: boolean;
  /** 카드 클릭 시 이동할 경로 */
  href?: string;
  /** 우측 상단 보조 컨텐츠 (Tooltip 트리거 등) */
  rightSlot?: React.ReactNode;
  /** 카드 하단 시각화 영역 (스파크라인 등) */
  bottomSlot?: React.ReactNode;
};

/**
 * KPI 카드 한 장.
 * 좌측 4px 색상 보더 + 라벨 + 큰 숫자 + 변화 뱃지 + 호버 시 [상세 보기 →].
 *
 * docs/design/01-main-dashboard.md §④ 참고.
 */
export function KpiCard({
  tone,
  icon: Icon,
  label,
  value,
  suffix,
  formatPreset,
  delta,
  invertDeltaColor,
  href,
  rightSlot,
  bottomSlot,
}: Props) {
  const inner = (
    <Card
      className={cn(
        "group relative flex h-full flex-col overflow-hidden border-l-4 transition-shadow duration-200",
        toneBorderLeft[tone],
        "bg-white shadow-sm hover:shadow-md",
        href && "cursor-pointer",
      )}
    >
      <CardContent className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <Icon
              size={16}
              className={cn(toneText[tone], "shrink-0")}
              aria-hidden
            />
            <span className="text-sm font-medium text-slate-600">{label}</span>
          </div>
          <div className="flex items-center gap-1.5">
            {typeof delta === "number" && (
              <KpiDeltaBadge delta={delta} invertColor={invertDeltaColor} />
            )}
            {rightSlot}
          </div>
        </div>

        <div className="flex items-baseline gap-1">
          <KpiCountUp
            to={value}
            formatPreset={formatPreset}
            className="text-[32px] font-bold leading-none tracking-tight tabular-nums text-slate-950"
          />
          {suffix && (
            <span className="pl-0.5 text-sm font-medium text-slate-600">
              {suffix}
            </span>
          )}
        </div>

        {bottomSlot && <div className="mt-1 -mx-1">{bottomSlot}</div>}

        {href && (
          <div className="mt-auto flex items-center justify-end pt-1 text-xs font-medium text-slate-500 opacity-0 transition-opacity duration-150 group-hover:text-slate-700 group-hover:opacity-100">
            상세 보기
            <ArrowRight size={12} className="ml-0.5" aria-hidden />
          </div>
        )}
      </CardContent>
    </Card>
  );

  return href ? (
    <Link href={href} aria-label={`${label} 상세 보기`} className="block h-full">
      {inner}
    </Link>
  ) : (
    inner
  );
}
