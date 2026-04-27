"use client";

import { useState } from "react";
import { MessageSquare } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import type { Vehicle } from "@/types";
import { formatVin } from "@/lib/format";

type Props = {
  vehicle: Vehicle | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const DEFAULT_TEMPLATE = (vehicle: Vehicle) => {
  const blocked = vehicle.checklist.required
    .filter((r) => r.status === "BLOCK" || r.status === "PENDING")
    .map((r) => `· ${r.name}`)
    .join("\n");
  if (!blocked) return "추가 보완이 필요한 사항을 기재해 주세요.";
  return `다음 항목 보완 요청드립니다.\n\n${blocked}\n\n매도인 측 협조 요청 부탁드립니다.`;
};

/**
 * 보완 요청 다이얼로그.
 * 영업 담당자(또는 관세사)에게 메시지를 발송. Mock 환경에서는 토스트만.
 */
export function RemediationRequestDialog({
  vehicle,
  open,
  onOpenChange,
}: Props) {
  const [message, setMessage] = useState("");

  const handleOpen = (next: boolean) => {
    if (next && vehicle) setMessage(DEFAULT_TEMPLATE(vehicle));
    onOpenChange(next);
  };

  const handleSubmit = () => {
    onOpenChange(false);
    toast.success(`보완 요청이 ${vehicle?.salesRep ?? "담당자"}에게 발송되었습니다.`);
    setMessage("");
  };

  if (!vehicle) return null;

  return (
    <Dialog open={open} onOpenChange={handleOpen}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-slate-950">
            <MessageSquare size={18} className="text-sky-700" aria-hidden />
            보완 요청
          </DialogTitle>
          <DialogDescription>
            영업 담당자에게 미흡한 항목 보완을 요청합니다.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 text-sm">
          <div className="rounded-md border bg-slate-50 px-3 py-2 text-xs">
            <p className="font-mono text-slate-700">{formatVin(vehicle.vin)}</p>
            <p className="mt-0.5 font-medium text-slate-900">{vehicle.model}</p>
            <p className="mt-0.5 text-slate-500">
              수신: <span className="font-medium text-slate-900">{vehicle.salesRep}</span>
            </p>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="remediation-message">메시지</Label>
            <Textarea
              id="remediation-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              className="resize-none"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            취소
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={message.trim().length === 0}
            className="bg-sky-700 text-white hover:bg-sky-800"
          >
            <MessageSquare size={14} aria-hidden />
            전송
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
