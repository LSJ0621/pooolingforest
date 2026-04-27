"use client";

import { Ship } from "lucide-react";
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
import { formatDate, formatVin } from "@/lib/format";
import type { Vehicle } from "@/types";

type Props = {
  vehicles: Vehicle[];
  destinationLabel: string;
  etd: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirmed?: () => void;
};

/**
 * 카트 차량으로 컨테이너 편성하기 — 확인 다이얼로그.
 * Mock 환경: 토스트 + 카트 비움. 실제 라우팅은 컨테이너 페이지로 이동(차후).
 */
export function CartSubmitDialog({
  vehicles,
  destinationLabel,
  etd,
  open,
  onOpenChange,
  onConfirmed,
}: Props) {
  const handleConfirm = () => {
    onOpenChange(false);
    toast.success(
      `${vehicles.length}대로 ${destinationLabel} 행 컨테이너 편성 완료. 회계 릴리즈 승인 요청을 발송했습니다.`,
    );
    onConfirmed?.();
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-md">
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2 text-slate-950">
            <Ship size={18} className="text-sky-700" aria-hidden />
            컨테이너 편성 확인
          </AlertDialogTitle>
          <AlertDialogDescription>
            아래 차량으로 컨테이너 편성을 등록합니다. 회계 릴리즈 승인이 떨어진 차량만 실제 적입됩니다.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="space-y-3 text-sm">
          <ul className="space-y-1 rounded-md border bg-slate-50 p-3 text-xs">
            {vehicles.map((v) => (
              <li
                key={v.vin}
                className="flex items-center justify-between gap-3"
              >
                <span className="truncate font-medium text-slate-900">
                  {v.model}
                </span>
                <span className="font-mono text-[10px] text-slate-500">
                  {formatVin(v.vin, true)}
                </span>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-2 gap-2 text-xs text-slate-600">
            <div>
              <p className="text-slate-500">목적지</p>
              <p className="font-medium text-slate-900">{destinationLabel}</p>
            </div>
            <div>
              <p className="text-slate-500">출항 예정일</p>
              <p className="font-medium text-slate-900">
                {etd ? formatDate(etd) : "—"}
              </p>
            </div>
          </div>
        </div>

        <AlertDialogFooter>
          <AlertDialogCancel>취소</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleConfirm}
            className="bg-sky-700 text-white hover:bg-sky-800"
          >
            편성하기
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
