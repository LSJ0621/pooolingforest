"use client";

import { Grid3x3, List } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import type { ContainerSize } from "@/types";

export type StockSort = "verifiedAtDesc" | "priceAsc" | "priceDesc" | "modelAsc";
export type StockView = "grid" | "table";

type Props = {
  total: number;
  filtered: number;
  destination: string;
  size: "ALL" | ContainerSize;
  sort: StockSort;
  view: StockView;
  destinations: { code: string; label: string }[];
  onChange: (next: {
    destination?: string;
    size?: "ALL" | ContainerSize;
    sort?: StockSort;
    view?: StockView;
  }) => void;
};

/**
 * 재고 풀 필터·정렬 바.
 * 목적지 / 사이즈 / 정렬 / 그리드-테이블 토글.
 */
export function StockPoolFilterBar({
  total,
  filtered,
  destination,
  size,
  sort,
  view,
  destinations,
  onChange,
}: Props) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border bg-white px-4 py-3">
      <div className="flex flex-wrap items-center gap-2">
        <Badge
          variant="outline"
          className="border-green-200 bg-green-50 text-green-800"
        >
          🟢 검증 완료 {total}대
        </Badge>
        {filtered !== total && (
          <span className="text-xs text-slate-500">
            (필터 결과 {filtered}대)
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Select
          value={destination}
          onValueChange={(v) => onChange({ destination: v ?? "ALL" })}
        >
          <SelectTrigger className="h-8 w-32 text-xs">
            <SelectValue placeholder="목적지" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">전체 목적지</SelectItem>
            {destinations.map((d) => (
              <SelectItem key={d.code} value={d.code}>
                {d.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={size}
          onValueChange={(v) =>
            onChange({ size: (v ?? "ALL") as "ALL" | ContainerSize })
          }
        >
          <SelectTrigger className="h-8 w-28 text-xs">
            <SelectValue placeholder="사이즈" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">전체 사이즈</SelectItem>
            <SelectItem value="SMALL">Small</SelectItem>
            <SelectItem value="MEDIUM">Medium</SelectItem>
            <SelectItem value="LARGE">Large</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={sort}
          onValueChange={(v) =>
            onChange({ sort: (v ?? "verifiedAtDesc") as StockSort })
          }
        >
          <SelectTrigger className="h-8 w-36 text-xs">
            <SelectValue placeholder="정렬" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="verifiedAtDesc">검증 완료일 ↓</SelectItem>
            <SelectItem value="priceAsc">매입가 ↑</SelectItem>
            <SelectItem value="priceDesc">매입가 ↓</SelectItem>
            <SelectItem value="modelAsc">차종 가나다</SelectItem>
          </SelectContent>
        </Select>

        <div className="flex overflow-hidden rounded-md border">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onChange({ view: "grid" })}
            className={cn(
              "h-8 rounded-none px-2",
              view === "grid"
                ? "bg-slate-100 text-slate-950"
                : "text-slate-500",
            )}
            aria-pressed={view === "grid"}
          >
            <Grid3x3 size={14} aria-hidden />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onChange({ view: "table" })}
            className={cn(
              "h-8 rounded-none px-2",
              view === "table"
                ? "bg-slate-100 text-slate-950"
                : "text-slate-500",
            )}
            aria-pressed={view === "table"}
          >
            <List size={14} aria-hidden />
          </Button>
        </div>
      </div>
    </div>
  );
}
