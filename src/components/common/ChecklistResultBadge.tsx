import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { checklistResultVisual, type StatusTone } from "@/lib/status";
import type { ChecklistResult } from "@/types";

type Props = {
  result: ChecklistResult;
  size?: "sm" | "md";
  className?: string;
};

const SIZE_CLASS: Record<"sm" | "md", string> = {
  sm: "text-xs gap-1 px-1.5 py-0.5",
  md: "text-sm gap-1.5 px-2.5 py-1",
};

const TONE_CLASS: Record<StatusTone, string> = {
  success: "bg-green-100 text-green-800 border-green-200",
  warning: "bg-yellow-100 text-yellow-800 border-yellow-200",
  destructive: "bg-red-100 text-red-800 border-red-200",
  info: "bg-sky-100 text-sky-800 border-sky-200",
  muted: "bg-slate-100 text-slate-700 border-slate-200",
};

/**
 * 차량 상태 3분류(VERIFIED / WARNING / BLOCKED)를 색·아이콘·라벨 동반 뱃지로 표시.
 *
 * docs/design/00-design-system.md §2.2 — 모든 페이지에서 일관 사용.
 * 색상 단독 정보 금지 원칙에 따라 반드시 아이콘 + 한국어 라벨 동반.
 */
export function ChecklistResultBadge({
  result,
  size = "md",
  className,
}: Props) {
  const visual = checklistResultVisual[result];
  const Icon = visual.icon;
  return (
    <Badge
      variant="outline"
      className={cn(
        "inline-flex items-center font-medium border",
        SIZE_CLASS[size],
        TONE_CLASS[visual.tone],
        className,
      )}
    >
      <Icon size={size === "sm" ? 12 : 14} aria-hidden />
      <span>{visual.label}</span>
    </Badge>
  );
}
