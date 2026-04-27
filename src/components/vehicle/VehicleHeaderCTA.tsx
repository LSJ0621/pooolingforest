"use client";

import { useState } from "react";
import { CheckCircle2, MessageSquare, PauseCircle, XCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { BlockReasonSheet } from "@/components/dashboard/BlockReasonSheet";
import { ReleaseConfirmDialog } from "@/components/dashboard/ReleaseConfirmDialog";
import { cn } from "@/lib/utils";
import type { Vehicle } from "@/types";
import { RemediationRequestDialog } from "./RemediationRequestDialog";

type Props = {
  vehicle: Vehicle;
};

/**
 * 차량 상세 헤더 우측 CTA 버튼 그룹.
 * 차량 상태에 따라 액션 분기:
 *  - VERIFIED / WARNING: [✅ 릴리즈 승인] · [⏸ 보류] · [📩 보완 요청]
 *  - BLOCKED: [📩 보완 요청] · [차단 사유]
 *  - 적입 이후: 비활성 안내
 */
export function VehicleHeaderCTA({ vehicle }: Props) {
  const [releaseOpen, setReleaseOpen] = useState(false);
  const [blockSheet, setBlockSheet] = useState(false);
  const [remediation, setRemediation] = useState(false);

  const result = vehicle.checklistResult;
  const afterRelease =
    vehicle.status === "LOADED" || vehicle.status === "SEAL_CONFIRMED";

  if (afterRelease) {
    return (
      <div className="rounded-md border border-green-200 bg-green-50 px-3 py-2 text-xs text-green-800">
        <div className="flex items-center gap-1.5 font-medium">
          <CheckCircle2 size={12} aria-hidden />
          <span>이미 릴리즈 승인됨</span>
        </div>
        <p className="mt-0.5 text-green-700">
          현재 단계: {vehicle.status === "LOADED" ? "적입" : "봉인 확인"}
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-1.5">
        {result === "BLOCKED" ? (
          <>
            <Button
              size="sm"
              onClick={() => setRemediation(true)}
              className={cn("bg-sky-700 text-white hover:bg-sky-800")}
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
              onClick={() => setReleaseOpen(true)}
              className="bg-sky-700 text-white hover:bg-sky-800"
            >
              <CheckCircle2 size={14} aria-hidden />
              릴리즈 승인
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => toast.info("보류 처리됨 (Mock)")}
            >
              <PauseCircle size={14} aria-hidden />
              보류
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
        open={releaseOpen}
        onOpenChange={setReleaseOpen}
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
