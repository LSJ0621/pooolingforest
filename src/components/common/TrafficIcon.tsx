import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  MinusCircle,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { ChecklistItemStatus } from "@/types";

const ICON_MAP: Record<ChecklistItemStatus, LucideIcon> = {
  PASS: CheckCircle2,
  WARN: AlertTriangle,
  BLOCK: XCircle,
  PENDING: Loader2,
  NA: MinusCircle,
};

const COLOR_MAP: Record<ChecklistItemStatus, string> = {
  PASS: "text-green-600",
  WARN: "text-yellow-600",
  BLOCK: "text-red-600",
  PENDING: "text-sky-600 motion-safe:animate-spin",
  NA: "text-slate-400",
};

type Props = {
  status: ChecklistItemStatus;
  className?: string;
  size?: number;
};

/**
 * 체크리스트 항목 상태(✓ / △ / ✕ / 진행중 / N/A)를 일관된 Lucide 아이콘 + 색상으로 표시.
 * docs/design/00-design-system.md §6 — 모든 페이지에서 동일한 시각으로 통일.
 */
export function TrafficIcon({ status, className, size = 16 }: Props) {
  const Icon = ICON_MAP[status];
  return (
    <Icon
      size={size}
      className={cn(COLOR_MAP[status], className)}
      aria-hidden
    />
  );
}
