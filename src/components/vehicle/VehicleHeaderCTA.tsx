"use client";

import { useState } from "react";
import { CheckCircle2, MessageSquare, Undo2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BlockReasonSheet } from "@/components/dashboard/BlockReasonSheet";
import { ReleaseConfirmDialog } from "@/components/dashboard/ReleaseConfirmDialog";
import type { Vehicle } from "@/types";
import { CancelApprovalDialog } from "./CancelApprovalDialog";
import { RemediationRequestDialog } from "./RemediationRequestDialog";

type Props = {
  vehicle: Vehicle;
};

/**
 * 차량 상세 헤더 우측 CTA 버튼 그룹.
 * 회계 페르소나의 단일 결정 흐름:
 *  - 이미 승인됨(LOADED/SEAL_CONFIRMED): [승인 취소] (사유 입력 필수)
 *  - VERIFIED / WARNING (승인 대기): [승인] · [보완 요청]
 *  - BLOCKED: [보완 요청] · [차단 사유]
 */
export function VehicleHeaderCTA({ vehicle }: Props) {
  const [approveOpen, setApproveOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [blockSheet, setBlockSheet] = useState(false);
  const [remediation, setRemediation] = useState(false);

  const result = vehicle.checklistResult;
  const isApproved =
    vehicle.status === "LOADED" || vehicle.status === "SEAL_CONFIRMED";

  return (
    <>
      <div className="flex flex-col gap-1.5">
        {isApproved ? (
          <Button
            size="sm"
            variant="outline"
            onClick={() => setCancelOpen(true)}
            className="border-red-200 text-red-700 hover:bg-red-50 hover:text-red-800"
          >
            <Undo2 size={14} aria-hidden />
            승인 취소
          </Button>
        ) : result === "BLOCKED" ? (
          <>
            <Button
              size="sm"
              onClick={() => setRemediation(true)}
              className="bg-sky-700 text-white hover:bg-sky-800"
            >
              <MessageSquare size={14} aria-hidden />
              보완 요청
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setBlockSheet(true)}
              className="text-red-700"
            >
              <XCircle size={14} aria-hidden />
              차단 사유
            </Button>
          </>
        ) : (
          <>
            <Button
              size="sm"
              onClick={() => setApproveOpen(true)}
              className="bg-sky-700 text-white hover:bg-sky-800"
            >
              <CheckCircle2 size={14} aria-hidden />
              승인
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setRemediation(true)}
              className="text-slate-600"
            >
              <MessageSquare size={14} aria-hidden />
              보완 요청
            </Button>
          </>
        )}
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
      <BlockReasonSheet
        vehicle={blockSheet ? vehicle : null}
        open={blockSheet}
        onOpenChange={setBlockSheet}
      />
      <RemediationRequestDialog
        vehicle={remediation ? vehicle : null}
        open={remediation}
        onOpenChange={setRemediation}
      />
    </>
  );
}
