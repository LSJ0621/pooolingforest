"use client";

import Link from "next/link";
import { CheckCircle2, Clock, Plus, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatVin } from "@/lib/format";
import { type EnrichedSlot } from "@/lib/container-utils";

type Props = {
  slots: EnrichedSlot[];
};

const STATUS_TONE = {
  RELEASED: "bg-green-50 border-green-600 text-green-900",
  PENDING: "bg-sky-50 border-sky-400 text-sky-900",
  BLOCKED: "bg-red-50 border-red-600 text-red-900",
  EMPTY: "bg-slate-50 border-dashed border-slate-300 text-slate-400",
} as const;

const STATUS_LABEL = {
  RELEASED: "릴리즈 OK",
  PENDING: "회계 승인 대기",
  BLOCKED: "차단",
  EMPTY: "빈 슬롯",
} as const;

/**
 * 컨테이너 5칸 슬롯 시각화.
 * 슬롯 클릭 → 차량 상세 (BLOCKED/PENDING/RELEASED), EMPTY는 안내.
 */
export function ContainerSlotGrid({ slots }: Props) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {slots.map((slot) => {
        const tone = STATUS_TONE[slot.status];
        const Icon =
          slot.status === "RELEASED"
            ? CheckCircle2
            : slot.status === "PENDING"
              ? Clock
              : slot.status === "BLOCKED"
                ? XCircle
                : Plus;

        const inner = (
          <div
            className={cn(
              "flex aspect-[4/5] flex-col items-center justify-center gap-1.5 rounded-md border-2 px-2 py-3 text-center transition-transform duration-150",
              tone,
              slot.vin && "hover:scale-[1.03] hover:shadow-sm",
            )}
          >
            <span className="text-[10px] font-medium uppercase tracking-wide text-slate-500">
              슬롯 {slot.slotNo}
            </span>
            <Icon size={20} aria-hidden />
            {slot.vehicle ? (
              <>
                <p className="truncate text-xs font-semibold">
                  {slot.vehicle.model}
                </p>
                <p className="font-mono text-[10px] opacity-75">
                  {formatVin(slot.vehicle.vin, true)}
                </p>
              </>
            ) : (
              <p className="text-xs">차량 추가</p>
            )}
            {slot.status === "BLOCKED" && slot.blockReason && (
              <p className="truncate text-[10px] font-medium">
                {slot.blockReason}
              </p>
            )}
            <span className="text-[10px] text-slate-500">
              {STATUS_LABEL[slot.status]}
            </span>
          </div>
        );

        if (slot.vin) {
          return (
            <Link key={slot.slotNo} href={`/vehicles/${slot.vin}`}>
              {inner}
            </Link>
          );
        }
        return <div key={slot.slotNo}>{inner}</div>;
      })}
    </div>
  );
}
