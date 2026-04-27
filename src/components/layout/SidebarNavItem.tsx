import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  icon: LucideIcon;
  label: string;
  isActive?: boolean;
  /** 우측에 표시할 카운트 뱃지 (예: 미해결 긴급 알림 수). 0이면 숨김. */
  badgeCount?: number;
  /** 뱃지 톤 — 기본 "destructive" (red). info/warning 도 지원 */
  badgeTone?: "destructive" | "warning" | "info";
};

const BADGE_TONE: Record<NonNullable<Props["badgeTone"]>, string> = {
  destructive: "bg-red-600 text-white",
  warning: "bg-yellow-500 text-white",
  info: "bg-sky-600 text-white",
};

/**
 * 사이드바 단일 항목.
 * 활성 상태: 좌측 4px 색상 보더 + sky-50 배경 + sky-700 텍스트.
 * 우측에 카운트 뱃지(>0일 때) 노출 가능.
 */
export function SidebarNavItem({
  href,
  icon: Icon,
  label,
  isActive,
  badgeCount,
  badgeTone = "destructive",
}: Props) {
  const showBadge = typeof badgeCount === "number" && badgeCount > 0;
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 rounded-md py-2 pl-3 pr-3 text-sm font-medium transition-colors duration-100",
        "border-l-4",
        isActive
          ? "border-l-sky-600 bg-sky-50 text-sky-700"
          : "border-l-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900",
      )}
    >
      <Icon size={18} aria-hidden />
      <span className="flex-1">{label}</span>
      {showBadge && (
        <span
          aria-label={`${label} ${badgeCount}건`}
          className={cn(
            "inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-semibold tabular-nums",
            BADGE_TONE[badgeTone],
          )}
        >
          {badgeCount}
        </span>
      )}
    </Link>
  );
}
