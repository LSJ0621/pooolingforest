import Link from "next/link";
import { ArrowRight, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { formatKrw, formatVin } from "@/lib/format";
import { CONTAINER_SIZE_LABEL } from "@/types";
import { type EnrichedSlot } from "@/lib/container-utils";

type Props = {
  blockedSlots: EnrichedSlot[];
};

/**
 * 차단 차량 패널 — BLOCKED 슬롯 정보 표시.
 */
export function BlockedVehiclePanel({ blockedSlots }: Props) {
  if (blockedSlots.length === 0) return null;
  return (
    <Card className="border-red-200">
      <CardHeader className="border-b border-red-200 bg-red-50/40 px-4 py-3">
        <div className="flex items-center gap-2">
          <XCircle size={16} className="text-red-600" aria-hidden />
          <h3 className="text-sm font-semibold text-red-900">
            차단 차량 ({blockedSlots.length})
          </h3>
        </div>
      </CardHeader>
      <CardContent className="space-y-2 p-4">
        {blockedSlots.map((slot) => (
          <div
            key={slot.slotNo}
            className="rounded-md border border-red-200 bg-red-50/40 p-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                {slot.vehicle && (
                  <>
                    <p className="text-sm font-semibold text-slate-950">
                      {slot.vehicle.model}
                    </p>
                    <p className="font-mono text-xs text-slate-600">
                      {formatVin(slot.vehicle.vin, true)} ·{" "}
                      {CONTAINER_SIZE_LABEL[slot.vehicle.size]} ·{" "}
                      <span className="tabular-nums">
                        {formatKrw(slot.vehicle.purchase.price)}
                      </span>
                    </p>
                  </>
                )}
                {slot.blockReason && (
                  <p className="mt-1 text-xs font-medium text-red-700">
                    차단 사유: {slot.blockReason}
                  </p>
                )}
              </div>
              {slot.vin && (
                <Link
                  href={`/vehicles/${slot.vin}`}
                  className="inline-flex shrink-0 items-center gap-0.5 text-xs font-medium text-red-700 hover:text-red-900"
                >
                  차량 상세
                  <ArrowRight size={12} aria-hidden />
                </Link>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
