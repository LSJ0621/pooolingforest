"use client";

import { useRouter } from "next/navigation";
import { Bell } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { alarmLevelVisual, toneText } from "@/lib/status";
import { formatRelativeTime } from "@/lib/format";
import type { Alarm } from "@/types";

type Props = {
  alarms: Alarm[];
  urgentCount: number;
};

/**
 * 헤더 알림 벨.
 * - 클릭 시 최근 알람 5건 드롭다운
 * - URGENT 카운트 > 0이면 우상단에 빨간 뱃지
 * - 알람 클릭 → targetVin 있으면 차량 상세 페이지로 이동
 */
export function HeaderNotificationBell({ alarms, urgentCount }: Props) {
  const router = useRouter();
  const top5 = alarms.slice(0, 5);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`알림${urgentCount > 0 ? ` (긴급 ${urgentCount}건)` : ""}`}
        className={cn(
          "relative inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-700 transition-colors",
          "hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700",
        )}
      >
        <Bell size={18} aria-hidden />
        {urgentCount > 0 && (
          <Badge
            variant="destructive"
            className="absolute -top-1 -right-1 h-4 min-w-4 justify-center rounded-full px-1 text-[10px] leading-none"
          >
            {urgentCount}
          </Badge>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuLabel className="flex items-center justify-between">
          <span>알림</span>
          <span className="text-xs font-normal text-slate-500">
            긴급 {urgentCount}건
          </span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {top5.length === 0 ? (
          <div className="px-2 py-6 text-center text-sm text-slate-500">
            활성 알림이 없습니다.
          </div>
        ) : (
          top5.map((alarm) => {
            const visual = alarmLevelVisual[alarm.level];
            const Icon = visual.icon;
            const href = alarm.targetVin
              ? `/vehicles/${alarm.targetVin}`
              : "/";
            return (
              <DropdownMenuItem
                key={alarm.id}
                className="flex cursor-pointer items-start gap-2.5 py-2"
                onSelect={() => router.push(href)}
              >
                <Icon
                  size={14}
                  className={cn(toneText[visual.tone], "mt-0.5 shrink-0")}
                  aria-hidden
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-900">
                    {alarm.title}
                  </p>
                  <p className="text-xs text-slate-500">
                    {formatRelativeTime(alarm.triggeredAt)}
                  </p>
                </div>
              </DropdownMenuItem>
            );
          })
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="cursor-pointer justify-center text-sm text-sky-700"
          onSelect={() => router.push("/")}
        >
          전체 알림 보기 →
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
