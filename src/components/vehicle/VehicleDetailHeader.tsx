import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ChecklistResultBadge } from "@/components/common/ChecklistResultBadge";
import { formatDate } from "@/lib/format";
import type { Vehicle } from "@/types";
import { VehicleHeaderCTA } from "./VehicleHeaderCTA";
import { VehicleStateMachine } from "./VehicleStateMachine";
import { VinCopyButton } from "./VinCopyButton";

type Props = {
  vehicle: Vehicle;
};

/**
 * 차량 상세 페이지 상단 헤더.
 * VIN(복사 버튼) + 차종/연식/주행 + 6단계 상태 머신 + 우측 CTA.
 *
 * docs/design/02-vehicle-detail.md §④ 참고.
 */
export function VehicleDetailHeader({ vehicle }: Props) {
  const blocked = vehicle.checklistResult === "BLOCKED";

  return (
    <div className="space-y-4 rounded-lg border bg-white p-6 shadow-sm">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-700"
      >
        <ArrowLeft size={14} aria-hidden />
        대시보드로
      </Link>

      <div className="flex items-start justify-between gap-6">
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <h1 className="font-mono text-xl font-semibold tracking-tight text-slate-950">
              {vehicle.vin}
            </h1>
            <VinCopyButton vin={vehicle.vin} />
            <ChecklistResultBadge
              result={vehicle.checklistResult}
              size="md"
              className="ml-2"
            />
          </div>

          <p className="text-base text-slate-700">
            <span className="font-medium text-slate-900">{vehicle.model}</span>
            <span className="text-slate-400"> · </span>
            <span>{vehicle.year}</span>
            <span className="text-slate-400"> · </span>
            <span className="tabular-nums">
              {vehicle.mileageKm.toLocaleString("ko-KR")}km
            </span>
          </p>

          <p className="text-xs text-slate-500">
            담당 영업{" "}
            <span className="font-medium text-slate-700">
              {vehicle.salesRep}
            </span>{" "}
            · 매집일{" "}
            <span className="font-medium text-slate-700">
              {formatDate(vehicle.purchase.purchaseDate)}
            </span>
          </p>
        </div>

        <div className="shrink-0">
          <VehicleHeaderCTA vehicle={vehicle} />
        </div>
      </div>

      <div className="rounded-md border bg-slate-50 px-5 py-4">
        <VehicleStateMachine current={vehicle.status} blocked={blocked} />
      </div>
    </div>
  );
}
