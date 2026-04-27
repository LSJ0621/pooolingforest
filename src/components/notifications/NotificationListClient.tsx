"use client";

import { useMemo, useState } from "react";
import { Bell } from "lucide-react";
import { AlarmDetailDialog } from "@/components/alarm/AlarmDetailDialog";
import { AlarmList } from "@/components/alarm/AlarmList";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { sortAlarms } from "@/lib/mock";
import { cn } from "@/lib/utils";
import { ALARM_LEVEL_LABEL, type Alarm, type AlarmLevel } from "@/types";

type FilterValue = "all" | AlarmLevel;

type Props = {
  alarms: Alarm[];
};

const FILTER_ORDER: FilterValue[] = ["all", "URGENT", "SALES", "INFO"];

/**
 * 알림 페이지 클라이언트 셸.
 * - 단계별 필터 칩 (전체 / 긴급 / 정보)
 * - 클릭 시 AlarmDetailDialog
 */
export function NotificationListClient({ alarms }: Props) {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [selected, setSelected] = useState<Alarm | null>(null);

  // 단계별 카운트
  const counts = useMemo<Record<FilterValue, number>>(() => {
    return {
      all: alarms.length,
      URGENT: alarms.filter((a) => a.level === "URGENT").length,
      SALES: alarms.filter((a) => a.level === "SALES").length,
      INFO: alarms.filter((a) => a.level === "INFO").length,
    };
  }, [alarms]);

  // 필터링 + 정렬
  const filtered = useMemo(() => {
    const list =
      filter === "all" ? alarms : alarms.filter((a) => a.level === filter);
    return sortAlarms(list);
  }, [alarms, filter]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {FILTER_ORDER.map((value) => (
          <FilterChip
            key={value}
            value={value}
            count={counts[value]}
            active={filter === value}
            onClick={() => setFilter(value)}
          />
        ))}
      </div>

      <Card className="overflow-hidden">
        <CardHeader className="flex flex-row items-center gap-2 space-y-0 border-b px-4 py-3">
          <Bell size={16} className="text-slate-700" aria-hidden />
          <h2 className="text-sm font-semibold text-slate-900">
            {filter === "all" ? "전체 알림" : `${ALARM_LEVEL_LABEL[filter]} 알림`}
          </h2>
          <span className="text-xs tabular-nums text-slate-500">
            ({filtered.length}건)
          </span>
        </CardHeader>
        <CardContent className="p-0">
          <AlarmList alarms={filtered} onSelect={(a) => setSelected(a)} />
        </CardContent>
      </Card>

      <AlarmDetailDialog
        alarm={selected}
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
      />
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 필터 칩
// ─────────────────────────────────────────────────────────

type ChipProps = {
  value: FilterValue;
  count: number;
  active: boolean;
  onClick: () => void;
};

function FilterChip({ value, count, active, onClick }: ChipProps) {
  const label = value === "all" ? "전체" : ALARM_LEVEL_LABEL[value];
  const activeTone =
    value === "URGENT"
      ? "border-red-300 bg-red-50 text-red-700"
      : value === "SALES"
        ? "border-yellow-300 bg-yellow-50 text-yellow-700"
        : value === "INFO"
          ? "border-sky-300 bg-sky-50 text-sky-700"
          : "border-slate-400 bg-slate-100 text-slate-800";
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors",
        active
          ? activeTone
          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
      )}
    >
      <span>{label}</span>
      <span className="tabular-nums">{count}</span>
    </button>
  );
}
