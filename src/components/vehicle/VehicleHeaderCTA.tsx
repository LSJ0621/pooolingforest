"use client";

import { useState } from "react";
import { CheckCircle2, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ReleaseConfirmDialog } from "@/components/dashboard/ReleaseConfirmDialog";
import type { Vehicle } from "@/types";
import { CancelApprovalDialog } from "./CancelApprovalDialog";

type Props = {
  vehicle: Vehicle;
};

/**
 * 차량 상세 헤더 우측 CTA 버튼 그룹.
 *
 * 모든 차량에 대해 [승인] / [승인 취소] 두 버튼만 노출.
 * 차량의 현재 단계에 따라 한쪽이 자동으로 비활성화된다.
 *  - 승인 대기(DRAFT/COLLECTING/VERIFYING/PENDING_RELEASE) → [승인] 활성, [승인 취소] 비활성
 *  - 이미 승인됨(LOADED/SEAL_CONFIRMED)                     → [승인] 비활성, [승인 취소] 활성
 *
 * [승인 취소] 클릭 시 사유 입력(5자 이상) 강제 — CancelApprovalDialog.
 */
export function VehicleHeaderCTA({ vehicle }: Props) {
  const [approveOpen, setApproveOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);

  const isApproved =
    vehicle.status === "LOADED" || vehicle.status === "SEAL_CONFIRMED";

  return (
    <>
      <div className="flex flex-col gap-1.5">
        <Button
          size="sm"
          onClick={() => setApproveOpen(true)}
          disabled={isApproved}
          className="bg-sky-700 text-white hover:bg-sky-800 disabled:bg-slate-200 disabled:text-slate-400"
        >
          <CheckCircle2 size={14} aria-hidden />
          승인
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setCancelOpen(true)}
          disabled={!isApproved}
          className="border-red-200 text-red-700 hover:bg-red-50 hover:text-red-800 disabled:border-slate-200 disabled:bg-white disabled:text-slate-400"
        >
          <Undo2 size={14} aria-hidden />
          승인 취소
        </Button>
      </div>

      <ReleaseConfirmDialog
        vehicle={vehicle}
        open={approveOpen}
        onOpenChange={setApproveOpen}
      />
      <CancelApprovalDialog
        vehicle={cancelOpen ? vehicle : null}
        open={cancelOpen}
        onOpenChange={setCancelOpen}
      />
    </>
  );
}
