"use client";

import { useRouter } from "next/navigation";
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
import { formatKrw } from "@/lib/format";
import type { VehicleRegisterFormValues } from "@/lib/forms/vehicle-register-schema";

type Props = {
  values: Partial<VehicleRegisterFormValues>;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const STORAGE_KEY = "pf:vehicle-register-draft";

export function SubmitConfirmDialog({ values, open, onOpenChange }: Props) {
  const router = useRouter();

  const handleConfirm = () => {
    onOpenChange(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    toast.success("매집 등록 완료! 자동 검증을 시작합니다.");
    router.push(
      `/vehicles/new/success?vin=${encodeURIComponent(values.vin ?? "")}`,
    );
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2 text-slate-950">
            <CheckCircle2 size={18} className="text-sky-700" aria-hidden />
            매집 등록 제출
          </AlertDialogTitle>
          <AlertDialogDescription>
            차량 카드를 생성하고 자동 검증 흐름에 진입시킵니다.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="rounded-md border bg-slate-50 p-3 text-sm">
          <p className="font-mono text-xs text-slate-700">{values.vin}</p>
          <p className="mt-1 font-medium text-slate-900">
            {values.model} · {values.year}
          </p>
          {values.price && (
            <p className="mt-0.5 text-xs text-slate-600">
              매입가 {formatKrw(values.price)}
            </p>
          )}
        </div>
        <AlertDialogFooter>
          <AlertDialogCancel>취소</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleConfirm}
            className="bg-sky-700 text-white hover:bg-sky-800"
          >
            제출
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
