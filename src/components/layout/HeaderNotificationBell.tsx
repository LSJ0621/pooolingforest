"use client";

import Link from "next/link";
import { useState } from "react";
import { Bell, ChevronDown } from "lucide-react";
import { AlarmDetailDialog } from "@/components/alarm/AlarmDetailDialog";
import { AlarmList } from "@/components/alarm/AlarmList";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import type { Alarm } from "@/types";

const PAGE_SIZE = 5;

type Props = {
  alarms: Alarm[];
  urgentCount: number;
  /** 영업팀 긴급요청 카운트 (노란 뱃지) */
  salesCount: number;
};

/**
 * 헤더 알림 벨.
 * - 정렬된 알람 5건씩 노출, [더 보기 ▼] 로 5건씩 추가
 * - 알람 클릭 → 팝오버 닫고 AlarmDetailDialog 오픈
 * - URGENT 카운트 > 0 → 우상단 빨간 뱃지 (긴급)
 * - SALES 카운트 > 0 → 우상단 노란 뱃지 (영업팀, 빨간 뱃지 옆)
 */
export function HeaderNotificationBell({
  alarms,
  urgentCount,
  salesCount,
}: Props) {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState<Alarm | null>(null);

  // 팝오버 열릴 때마다 visible 리셋해 5건부터 시작
  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (next) setVisible(PAGE_SIZE);
  };

  const list = alarms.slice(0, visible);
  const hasMore = alarms.length > visible;

  const handleSelect = (alarm: Alarm) => {
    setOpen(false);
    setSelected(alarm);
  };

  return (
    <>
      <Popover open={open} onOpenChange={handleOpenChange}>
        <PopoverTrigger
          aria-label={buildBellAriaLabel(urgentCount, salesCount)}
          className={cn(
            "relative inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-700 transition-colors",
            "hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700",
          )}
        >
          <Bell size={18} aria-hidden />
          {/* 긴급(빨강) — 우측 상단 */}
          {urgentCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 h-4 min-w-4 justify-center rounded-full px-1 text-[10px] leading-none"
            >
              {urgentCount}
            </Badge>
          )}
          {/* 영업팀(노랑) — 긴급 뱃지가 있으면 그 옆, 없으면 같은 자리 */}
          {salesCount > 0 && (
            <span
              className={cn(
                "absolute h-4 min-w-4 rounded-full px-1 text-[10px] font-semibold leading-none tabular-nums",
                "inline-flex items-center justify-center bg-yellow-500 text-white",
                urgentCount > 0 ? "-top-1 -right-4" : "-top-1 -right-1",
              )}
              aria-hidden
            >
              {salesCount}
            </span>
          )}
        </PopoverTrigger>

        <PopoverContent
          align="end"
          sideOffset={8}
          className="w-80 gap-0 p-0"
        >
          {/* 헤더 — 긴급/영업팀 카운트 동시 노출 */}
          <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2.5">
            <span className="text-sm font-semibold text-slate-900">알림</span>
            <span className="flex items-center gap-2 text-xs font-normal text-slate-500">
              <span>
                <span className="text-red-700">긴급</span>{" "}
                <span className="tabular-nums">{urgentCount}</span>건
              </span>
              <span aria-hidden className="text-slate-300">
                ·
              </span>
              <span>
                <span className="text-yellow-700">영업팀</span>{" "}
                <span className="tabular-nums">{salesCount}</span>건
              </span>
            </span>
          </div>

          {/* 알람 목록 */}
          {list.length === 0 ? (
            <div className="px-3 py-6 text-center text-sm text-slate-500">
              활성 알림이 없습니다.
            </div>
          ) : (
            <div className="max-h-[420px] overflow-y-auto">
              <AlarmList alarms={list} onSelect={handleSelect} />
            </div>
          )}

          {/* 더 보기 */}
          {hasMore && (
            <button
              type="button"
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className={cn(
                "flex w-full items-center justify-center gap-1 border-t border-slate-100 py-2 text-xs font-medium",
                "text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900",
              )}
            >
              <ChevronDown size={14} aria-hidden />
              <span>
                {PAGE_SIZE}건 더 보기
                <span className="ml-1 text-slate-400 tabular-nums">
                  ({alarms.length - visible})
                </span>
              </span>
            </button>
          )}

          {/* 전체 보기 */}
          <div className="border-t border-slate-100 px-3 py-2 text-right">
            <Link
              href="/notifications"
              onClick={() => setOpen(false)}
              className="text-xs font-medium text-sky-700 hover:text-sky-800"
            >
              전체 알림 보기 →
            </Link>
          </div>
        </PopoverContent>
      </Popover>

      <AlarmDetailDialog
        alarm={selected}
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
      />
    </>
  );
}

/** 벨 aria-label — 긴급·영업팀 카운트가 0보다 크면 함께 안내 */
function buildBellAriaLabel(urgent: number, sales: number) {
  const parts: string[] = [];
  if (urgent > 0) parts.push(`긴급 ${urgent}건`);
  if (sales > 0) parts.push(`영업팀 ${sales}건`);
  return parts.length > 0 ? `알림 (${parts.join(", ")})` : "알림";
}
