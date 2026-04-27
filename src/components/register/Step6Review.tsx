"use client";

import { useFormContext } from "react-hook-form";
import { Check, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatKrw } from "@/lib/format";
import type { VehicleRegisterFormValues } from "@/lib/forms/vehicle-register-schema";
import {
  CONTAINER_SIZE_LABEL,
  PURCHASE_TYPE_LABEL,
} from "@/types";

type Props = {
  onJump: (step: number) => void;
};

/**
 * Step 6 — 검토.
 * 각 단계 요약 카드 + [수정] 버튼 → 해당 단계로 이동.
 */
export function Step6Review({ onJump }: Props) {
  const { watch } = useFormContext<VehicleRegisterFormValues>();
  const v = watch();

  const docCount = [
    v.docContract,
    v.docVehicleRegistration,
    v.docIdCard,
    v.docTransferReceipt,
  ].filter(Boolean).length;

  const photoCount = [
    v.photoFront,
    v.photoRear,
    v.photoLeft,
    v.photoRight,
    v.photoDashboard,
    v.photoVinPlate,
  ].filter(Boolean).length;

  const sections = [
    {
      step: 1,
      title: "차량 기본 정보",
      lines: [
        v.model && `${v.model} · ${v.year ?? "-"}`,
        v.mileageKm != null &&
          `${v.mileageKm.toLocaleString("ko-KR")}km · ${v.size ? CONTAINER_SIZE_LABEL[v.size] : "-"}`,
        v.vin && `VIN ${v.vin}`,
      ].filter(Boolean) as string[],
    },
    {
      step: 2,
      title: "매도인·매입 정보",
      lines: [
        v.vendorName && `${v.vendorName} · ${v.purchaseType ? PURCHASE_TYPE_LABEL[v.purchaseType] : "-"}`,
        v.price && `매입가 ${formatKrw(v.price)}`,
        v.purchaseDate && `매입일 ${v.purchaseDate}`,
      ].filter(Boolean) as string[],
    },
    {
      step: 3,
      title: "매입 증빙 5종",
      lines: [`첨부 ${docCount}/4 (이전등록 자동 첨부 예정)`],
    },
    {
      step: 4,
      title: "추가 증빙 + 의심 신호",
      lines: [
        `도난 미해당 확약서: ${v.theftAffidavit ? "✓" : "—"}`,
        `의심 신호: ${(v.suspicionFlags ?? []).length}개${(v.suspicionFlags ?? []).length > 0 ? ` · 경찰서 결과 ${v.policeReport ? "✓" : "—"}` : ""}`,
      ],
    },
    {
      step: 5,
      title: "차량 사진",
      lines: [`${photoCount}/6 첨부 완료`],
    },
  ];

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-600">
        제출 전 마지막으로 확인하세요. 각 카드의 [수정]으로 이동할 수 있습니다.
      </p>

      {sections.map((s) => (
        <div
          key={s.step}
          className={cn(
            "flex items-start justify-between gap-4 rounded-md border p-3",
          )}
        >
          <div className="flex min-w-0 items-start gap-3">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-600 text-[11px] font-semibold text-white">
              <Check size={12} aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-900">
                Step {s.step} — {s.title}
              </p>
              <ul className="mt-0.5 space-y-0.5 text-xs text-slate-600">
                {s.lines.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onJump(s.step)}
          >
            <Pencil size={12} aria-hidden />
            수정
          </Button>
        </div>
      ))}

      <div className="rounded-md border border-sky-200 bg-sky-50 p-3 text-sm">
        <p className="font-semibold text-sky-900">등록 후 진행</p>
        <ul className="mt-1 space-y-0.5 text-xs text-sky-800">
          <li>· 차량 카드가 생성됩니다.</li>
          <li>· {`'② 증빙 수집'`} 단계로 자동 진입합니다.</li>
          <li>· 시스템이 압류·말소·이전등록 자동 검증을 시작합니다.</li>
        </ul>
      </div>
    </div>
  );
}
