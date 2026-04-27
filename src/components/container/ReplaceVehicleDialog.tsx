"use client";

import { ArrowRight } from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { formatKrw, formatVin } from "@/lib/format";
import { findMockVehicle } from "@/lib/mock";
import { CONTAINER_SIZE_LABEL } from "@/types";
import type { RecommendedReplacement } from "@/types";

type Props = {
  blockedVin: string | null;
  blockReason?: string;
  candidate: RecommendedReplacement | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

/**
 * 차량 대체 다이얼로그 — 차단 차량을 추천 차량으로 교체.
 */
export function ReplaceVehicleDialog({
  blockedVin,
  blockReason,
  candidate,
  open,
  onOpenChange,
}: Props) {
  const blocked = blockedVin ? findMockVehicle(blockedVin) : null;

  const handleConfirm = () => {
    onOpenChange(false);
    if (candidate) {
      toast.success(
        `${candidate.model}이 슬롯에 투입되었습니다. 회계 릴리즈 승인 요청 발송.`,
      );
    }
  };

  if (!blocked || !candidate) return null;

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-md">
        <AlertDialogHeader>
          <AlertDialogTitle>차량 대체 확인</AlertDialogTitle>
          <AlertDialogDescription>
            차단 차량을 컨테이너에서 제거하고 추천 차량으로 교체합니다.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="space-y-2 text-sm">
          <Row
            tone="red"
            label="차단 차량 제거"
            model={blocked.model}
            vin={blocked.vin}
            size={blocked.size}
            price={blocked.purchase.price}
            note={blockReason}
          />
          <div className="flex items-center justify-center text-slate-400">
            <ArrowRight size={16} aria-hidden />
          </div>
          <Row
            tone="green"
            label="대체 차량 투입"
            model={candidate.model}
            vin={candidate.vin}
            size={candidate.size}
            price={candidate.purchasePrice}
          />
        </div>

        <AlertDialogFooter>
          <AlertDialogCancel>취소</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleConfirm}
            className="bg-sky-700 text-white hover:bg-sky-800"
          >
            대체하기
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function Row({
  tone,
  label,
  model,
  vin,
  size,
  price,
  note,
}: {
  tone: "red" | "green";
  label: string;
  model: string;
  vin: string;
  size: "SMALL" | "MEDIUM" | "LARGE";
  price: number;
  note?: string;
}) {
  const cls =
    tone === "red"
      ? "border-red-200 bg-red-50/60"
      : "border-green-200 bg-green-50/60";
  return (
    <div className={`rounded-md border p-2.5 ${cls}`}>
      <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <p className="mt-0.5 text-sm font-semibold text-slate-950">{model}</p>
      <p className="font-mono text-[10px] text-slate-500">
        {formatVin(vin, true)} · {CONTAINER_SIZE_LABEL[size]} ·{" "}
        <span className="tabular-nums">{formatKrw(price)}</span>
      </p>
      {note && (
        <p className="mt-1 text-[11px] font-medium text-red-700">{note}</p>
      )}
    </div>
  );
}
