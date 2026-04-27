"use client";

import { useEffect, useState } from "react";
import { Undo2 } from "lucide-react";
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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { formatVin } from "@/lib/format";
import type { Vehicle } from "@/types";

type Props = {
  vehicle: Vehicle | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const MIN_REASON_LENGTH = 5;

/**
 * 회계 승인 취소 다이얼로그.
 * - 사유 textarea 필수 (5자 이상)
 * - 확인 시 토스트 + 다이얼로그 닫힘 (mock — 실제 상태 변경 없음)
 *
 * 회계 팀장이 이미 승인한 차량에서 사후 차단 신호 등으로 승인을 거두는 시나리오.
 * 추후 감사 추적을 위해 사유 입력을 강제한다.
 */
export function CancelApprovalDialog({ vehicle, open, onOpenChange }: Props) {
  const [reason, setReason] = useState("");

  // 다이얼로그가 닫힐 때 사유 초기화
  useEffect(() => {
    if (!open) setReason("");
  }, [open]);

  const trimmed = reason.trim();
  const isValid = trimmed.length >= MIN_REASON_LENGTH;

  const handleConfirm = () => {
    if (!vehicle || !isValid) return;
    toast.success(
      `${formatVin(vehicle.vin, true)} 회계 승인 취소 완료. 사유: ${trimmed}`,
    );
    onOpenChange(false);
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-md">
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2 text-slate-950">
            <Undo2 size={18} className="text-red-600" aria-hidden />
            회계 승인 취소
          </AlertDialogTitle>
          <AlertDialogDescription>
            {vehicle ? (
              <>
                <span className="font-mono text-slate-900">
                  {formatVin(vehicle.vin, true)}
                </span>{" "}
                <span className="text-slate-700">{vehicle.model}</span> 차량의
                회계 승인을 취소합니다. 영업·관세사에 즉시 통보됩니다.
              </>
            ) : null}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="mt-2 space-y-2">
          <Label htmlFor="cancel-reason" className="text-sm font-medium text-slate-900">
            취소 사유 <span className="text-red-600">*</span>
          </Label>
          <Textarea
            id="cancel-reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="예: 압류 등기 신규 발견. 자동차365 갱신 결과 신규 압류 확인."
            rows={4}
            aria-invalid={!isValid && trimmed.length > 0}
          />
          <p className="text-[11px] text-slate-500">
            감사 추적을 위해 5자 이상 입력하세요.
          </p>
        </div>

        <AlertDialogFooter>
          <AlertDialogCancel>취소</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleConfirm}
            disabled={!isValid}
            className="bg-red-600 text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            승인 취소
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
