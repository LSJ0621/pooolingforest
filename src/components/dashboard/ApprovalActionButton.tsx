"use client";

import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ChecklistResult } from "@/types";

type Props = {
  result: ChecklistResult;
  onApprove: () => void;
  onShowBlockReason: () => void;
  onOpenDetail: () => void;
};

/**
 * 승인 큐의 행 액션 버튼 — 차량 상태별 분기.
 * - VERIFIED: [✅ 릴리즈 승인] (Primary, sky)
 * - WARNING: [상세 확인 →] (Outline)
 * - BLOCKED: [차단 사유] (Ghost, red)
 */
export function ApprovalActionButton({
  result,
  onApprove,
  onShowBlockReason,
  onOpenDetail,
}: Props) {
  if (result === "VERIFIED") {
    return (
      <Button
        size="sm"
        onClick={onApprove}
        className="bg-sky-700 text-white hover:bg-sky-800 active:scale-[0.98]"
      >
        <CheckCircle2 size={14} aria-hidden />
        릴리즈 승인
      </Button>
    );
  }
  if (result === "WARNING") {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={onOpenDetail}
        className="active:scale-[0.98]"
      >
        상세 확인
        <ArrowRight size={14} aria-hidden />
      </Button>
    );
  }
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={onShowBlockReason}
      className="text-red-700 hover:bg-red-50 hover:text-red-800 active:scale-[0.98]"
    >
      <XCircle size={14} aria-hidden />
      차단 사유
    </Button>
  );
}
