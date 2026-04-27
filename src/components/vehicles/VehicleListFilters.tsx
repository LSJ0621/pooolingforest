"use client";

import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { BUCKET_ICON, BUCKET_TONE } from "@/lib/vehicle-bucket";
import { toneBorder, toneText } from "@/lib/status";
import { VEHICLE_BUCKET_LABEL, VEHICLE_BUCKET_ORDER, type VehicleBucket } from "@/types";

export type FilterValue = VehicleBucket | "all";

type Props = {
  selected: FilterValue;
  onSelect: (value: FilterValue) => void;
  /** Bucket별 카운트 (전체 포함) */
  counts: Record<FilterValue, number>;
  /** VIN 검색 */
  query: string;
  onQueryChange: (q: string) => void;
};

/**
 * 차량 관리 상단 필터 칩(6종) + VIN 검색.
 */
export function VehicleListFilters({
  selected,
  onSelect,
  counts,
  query,
  onQueryChange,
}: Props) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-2">
        <FilterChip
          active={selected === "all"}
          label="전체"
          count={counts.all}
          onClick={() => onSelect("all")}
        />
        {VEHICLE_BUCKET_ORDER.map((bucket) => (
          <BucketChip
            key={bucket}
            bucket={bucket}
            count={counts[bucket]}
            active={selected === bucket}
            onClick={() => onSelect(bucket)}
          />
        ))}
      </div>
      <div className="relative w-full sm:w-72">
        <Search
          size={14}
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-400"
          aria-hidden
        />
        <input
          type="search"
          aria-label="VIN 검색"
          placeholder="VIN 또는 차종 검색"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          className={cn(
            "h-9 w-full rounded-md border border-slate-200 bg-white pr-3 pl-8",
            "text-sm text-slate-900 placeholder:text-slate-400",
            "focus-visible:border-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/30",
          )}
        />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 칩 컴포넌트
// ─────────────────────────────────────────────────────────

type ChipProps = {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
};

function FilterChip({ active, onClick, label, count }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors",
        active
          ? "border-sky-600 bg-sky-50 text-sky-700"
          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
      )}
    >
      <span>{label}</span>
      <span className="tabular-nums">{count}</span>
    </button>
  );
}

function BucketChip({
  bucket,
  count,
  active,
  onClick,
}: {
  bucket: VehicleBucket;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  const tone = BUCKET_TONE[bucket];
  const Icon = BUCKET_ICON[bucket];
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors",
        active
          ? cn(toneBorder[tone], toneText[tone], "bg-white shadow-[inset_0_-2px_0_0_currentColor]")
          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
      )}
    >
      <Icon size={12} className={active ? toneText[tone] : "text-slate-500"} aria-hidden />
      <span>{VEHICLE_BUCKET_LABEL[bucket]}</span>
      <span className="tabular-nums">{count}</span>
    </button>
  );
}
