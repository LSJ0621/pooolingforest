import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { toneBorderLeft, type StatusTone } from "@/lib/status";

type Tone = Extract<StatusTone, "success" | "warning" | "destructive" | "info" | "muted">;

type Props = {
  /** 셀 라벨 (작은 글씨 헤더) */
  label: string;
  /** 표시할 큰 숫자 — 이미 포맷된 문자열도 허용 */
  value: number | string;
  /** 라벨 옆 우측 슬롯 (예: KpiDeltaBadge) */
  rightSlot?: ReactNode;
  /** 숫자 아래 보조 영역 (예: "승인 9 / 차단해소 3") */
  sub?: ReactNode;
  /** 좌측 4px 보더 톤 — 기본 muted */
  tone?: Tone;
  /** 클릭 시 이동할 경로 (있으면 Link로 감쌈) */
  href?: string;
  /** 숨김 라벨 (접근성). href 있을 때만 사용 */
  ariaLabel?: string;
};

/**
 * 대시보드 미니 카운터 셀.
 * KpiCard 보다 작고 컴팩트한 변형 — 한 카드 안에 2~4개 미니 셀을 배치하는 용도.
 *
 * 사용처: TodayFlowCard (오늘의 흐름) / MyWorkCard (내 작업 현황).
 */
export function MetricMiniCell({
  label,
  value,
  rightSlot,
  sub,
  tone = "muted",
  href,
  ariaLabel,
}: Props) {
  const inner = (
    <div
      className={cn(
        "flex h-full flex-col gap-1.5 rounded-md border border-slate-200 border-l-4 bg-white p-3 transition-colors",
        toneBorderLeft[tone],
        href && "cursor-pointer hover:bg-slate-50",
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-500">{label}</span>
        {rightSlot}
      </div>
      <div className="text-[22px] font-bold leading-none tracking-tight tabular-nums text-slate-950">
        {value}
      </div>
      {sub && (
        <div className="mt-auto pt-0.5 text-[11px] leading-relaxed text-slate-500">
          {sub}
        </div>
      )}
    </div>
  );

  return href ? (
    <Link href={href} aria-label={ariaLabel ?? label} className="block h-full">
      {inner}
    </Link>
  ) : (
    inner
  );
}
