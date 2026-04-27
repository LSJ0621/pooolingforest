import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { matchingStatusVisual, type StatusTone } from "@/lib/status";
import type { MatchingStatus } from "@/types";

type Props = {
  status: MatchingStatus;
  size?: "sm" | "md";
  className?: string;
};

const TONE_CLASS: Record<StatusTone, string> = {
  success: "bg-green-100 text-green-800 border-green-200",
  warning: "bg-yellow-100 text-yellow-800 border-yellow-200",
  destructive: "bg-red-100 text-red-800 border-red-200",
  info: "bg-sky-100 text-sky-800 border-sky-200",
  muted: "bg-slate-100 text-slate-700 border-slate-200",
};

const SIZE_CLASS: Record<"sm" | "md", string> = {
  sm: "text-xs gap-1 px-1.5 py-0.5",
  md: "text-sm gap-1.5 px-2.5 py-1",
};

/**
 * 매입-매출 매칭 상태 (OK / WARN / BROKEN) 뱃지.
 */
export function MatchingBadge({ status, size = "sm", className }: Props) {
  const visual = matchingStatusVisual[status];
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
