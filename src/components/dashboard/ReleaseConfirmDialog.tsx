"use client";

import { CheckCircle2 } from "lucide-react";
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
import type { Vehicle } from "@/types";

type Props = {
  /** 단일 승인 — 차량 1대. 일괄 승인 시 vehicles 사용 */
  vehicle?: Vehicle;
  /** 일괄 승인 — 다수 차량 */
  vehicles?: Vehicle[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** 승인 완료 시 콜백 (예: 선택 초기화) */
  onConfirmed?: () => void;
};

/**
 * 회계 승인 확인 다이얼로그.
 * 단일·일괄 모두 처리. Mock 환경: 토스트 + 콜백.
 *
 * 회계 승인 = 검증 통과 결정. 이후 영업이 컨테이너 편성·선적 진행.
 */
export function ReleaseConfirmDialog({
  vehicle,
  vehicles,
  open,
  onOpenChange,
  onConfirmed,
}: Props) {
  const isBulk = !!vehicles && vehicles.length > 0;
  const list = isBulk ? vehicles! : vehicle ? [vehicle] : [];
  const count = list.length;

  const handleConfirm = () => {
    onOpenChange(false);
    if (count === 0) return;
    const msg =
      count === 1
        ? "회계 승인 완료. 영업에서 컨테이너 편성 가능합니다."
        : `${count}대 회계 승인 완료. 영업에서 컨테이너 편성 가능합니다.`;
    toast.success(msg);
    onConfirmed?.();
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-md">
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2 text-slate-950">
            <CheckCircle2 size={18} className="text-sky-700" aria-hidden />
            회계 승인
          </AlertDialogTitle>
          <AlertDialogDescription>
            {isBulk
              ? `${count}대 차량을 회계 승인 처리합니다. 영업에서 컨테이너 편성·선적이 가능해집니다.`
              : vehicle
                ? "이 차량을 회계 승인 처리합니다. 영업에서 컨테이너 편성·선적이 가능해집니다."
                : ""}
          </AlertDialogDescription>
        </AlertDialogHeader>
        {!isBulk && vehicle && (
          <div className="rounded-md border bg-slate-50 p-3 text-sm">
            <p className="font-mono text-xs text-slate-700">
              {formatVin(vehicle.vin)}
            </p>
            <p className="mt-1 font-medium text-slate-900">{vehicle.model}</p>
            <p className="mt-0.5 text-xs text-slate-600">
              매입가 {formatKrw(vehicle.purchase.price)}
              {vehicle.sales &&
                ` · 매출가 ${formatKrw(vehicle.sales.priceKrw)}`}
            </p>
          </div>
        )}
        <AlertDialogFooter>
          <AlertDialogCancel>취소</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleConfirm}
            className="bg-sky-700 text-white hover:bg-sky-800"
          >
            승인
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
