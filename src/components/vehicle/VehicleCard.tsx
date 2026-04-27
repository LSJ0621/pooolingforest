"use client";

import { Image as ImageIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { ChecklistResultBadge } from "@/components/common/ChecklistResultBadge";
import { cn } from "@/lib/utils";
import { formatDate, formatKrw, formatVin } from "@/lib/format";
import { CONTAINER_SIZE_LABEL, type Vehicle } from "@/types";

type Props = {
  vehicle: Vehicle;
  selected?: boolean;
  onToggleSelect?: () => void;
  onClick?: () => void;
  /** 카드 우측 하단 추가 액션 슬롯 (예: [+ 카트에 추가]) */
  actionSlot?: React.ReactNode;
};

/**
 * 차량 카드 — D2 재고 풀 / D3 대체 추천 등에서 재사용.
 * docs/design/03-stock-pool.md §④③ 참고.
 */
export function VehicleCard({
  vehicle,
  selected,
  onToggleSelect,
  onClick,
  actionSlot,
}: Props) {
  return (
    <Card
      className={cn(
        "group flex flex-col overflow-hidden transition-all duration-200",
        "hover:shadow-md",
        selected
          ? "border-2 border-sky-700 bg-sky-50/50"
          : "border-slate-200",
      )}
    >
      <div className="relative aspect-[16/9] bg-slate-100">
        {/* 사진 placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <ImageIcon size={32} className="text-slate-300" aria-hidden />
        </div>
        {onToggleSelect && (
          <div className="absolute left-2 top-2">
            <Checkbox
              checked={selected}
              onCheckedChange={onToggleSelect}
              aria-label={`${vehicle.vin} 선택`}
              className="bg-white"
            />
          </div>
        )}
        <div className="absolute right-2 top-2">
          <ChecklistResultBadge result={vehicle.checklistResult} size="sm" />
        </div>
      </div>

      <CardContent className="flex flex-1 flex-col gap-2 p-4">
        <div
          onClick={onClick}
          className={onClick ? "cursor-pointer" : undefined}
        >
          <p className="text-base font-semibold text-slate-950">
            {vehicle.model}
          </p>
          <p className="text-xs text-slate-600">
            {vehicle.year} ·{" "}
            <span className="tabular-nums">
              {vehicle.mileageKm.toLocaleString("ko-KR")}km
            </span>{" "}
            · {CONTAINER_SIZE_LABEL[vehicle.size]}
          </p>
        </div>

        <div className="space-y-0.5 text-xs">
          <p className="font-mono text-slate-500">
            {formatVin(vehicle.vin, true)}
          </p>
          <p className="font-medium tabular-nums text-slate-700">
            매입가 {formatKrw(vehicle.purchase.price)}
          </p>
          <p className="text-slate-500">
            매집 {formatDate(vehicle.purchase.purchaseDate)}
          </p>
        </div>

        {actionSlot && (
          <div className="mt-auto flex items-center justify-end gap-1 pt-1">
            {actionSlot}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
