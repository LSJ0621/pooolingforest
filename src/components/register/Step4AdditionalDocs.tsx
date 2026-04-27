"use client";

import { useFormContext } from "react-hook-form";
import { AlertTriangle, Check, FileSignature, UploadCloud } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import {
  THEFT_SUSPICION_FLAG_LABEL,
  type TheftSuspicionFlag,
} from "@/types";
import type { VehicleRegisterFormValues } from "@/lib/forms/vehicle-register-schema";

const FLAGS: TheftSuspicionFlag[] = [
  "OWNER_MISMATCH",
  "VIN_PLATE_TAMPERED",
  "REGISTRATION_FORGED",
  "BELOW_MARKET_PRICE",
  "VENDOR_UNCOOPERATIVE",
  "FREQUENT_VENDOR",
];

/**
 * Step 4 — 도난 미해당 확약서 + 의심 신호 체크.
 * 의심 신호 1개라도 체크 시 경찰서 차적조회 결과 첨부 필수.
 */
export function Step4AdditionalDocs() {
  const { watch, setValue } = useFormContext<VehicleRegisterFormValues>();
  const purchaseType = watch("purchaseType");
  const isIndividual = purchaseType === "INDIVIDUAL_CASH";
  const flags = watch("suspicionFlags") ?? [];
  const needsPolice = flags.length > 0;
  const theftAffidavit = watch("theftAffidavit") ?? false;
  const policeReport = watch("policeReport") ?? false;

  const toggleFlag = (flag: TheftSuspicionFlag) => {
    const next = flags.includes(flag)
      ? flags.filter((f) => f !== flag)
      : [...flags, flag];
    setValue("suspicionFlags", next, { shouldDirty: true });
  };

  return (
    <div className="space-y-5">
      {/* 도난 확약서 */}
      <div
        className={cn(
          "rounded-md border p-3",
          theftAffidavit
            ? "border-green-300 bg-green-50/60"
            : "border-dashed border-slate-300",
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <FileSignature
              size={16}
              className={cn(
                "mt-0.5",
                theftAffidavit ? "text-green-600" : "text-slate-400",
              )}
              aria-hidden
            />
            <div>
              <p className="text-sm font-medium text-slate-900">
                도난 미해당 확약서
                {isIndividual && <span className="ml-1 text-red-500">*</span>}
              </p>
              <p className="text-[11px] text-slate-500">
                매도인이 직접 서명한 확약서를 첨부 (개인 현금 매입 시 필수)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setValue("theftAffidavit", !theftAffidavit)}
            className={cn(
              "rounded-md border px-3 py-1 text-xs font-medium",
              theftAffidavit
                ? "border-green-300 bg-white text-green-700"
                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50",
            )}
          >
            {theftAffidavit ? (
              <>
                <Check size={12} className="mr-1 inline" aria-hidden />
                첨부됨
              </>
            ) : (
              <>
                <UploadCloud size={12} className="mr-1 inline" aria-hidden />
                파일 선택
              </>
            )}
          </button>
        </div>
      </div>

      {/* 의심 신호 체크리스트 */}
      <div>
        <div className="mb-2 flex items-start gap-2">
          <AlertTriangle
            size={14}
            className="mt-0.5 shrink-0 text-yellow-600"
            aria-hidden
          />
          <div>
            <p className="text-sm font-medium text-slate-900">
              의심 신호 체크리스트
            </p>
            <p className="text-[11px] text-slate-500">
              매집 시점에 발견한 의심 신호가 있다면 표시하세요.
            </p>
          </div>
        </div>
        <div className="space-y-1.5 rounded-md border bg-slate-50/40 p-3">
          {FLAGS.map((flag) => (
            <label
              key={flag}
              className="flex items-center gap-2 rounded px-1 py-1.5 text-sm hover:bg-white"
            >
              <Checkbox
                checked={flags.includes(flag)}
                onCheckedChange={() => toggleFlag(flag)}
              />
              <span className="text-slate-800">
                {THEFT_SUSPICION_FLAG_LABEL[flag]}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* 의심 신호 있을 때만 노출 */}
      {needsPolice && (
        <div
          className={cn(
            "rounded-md border-l-4 border-l-yellow-500 bg-yellow-50 p-3",
            "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-1 motion-safe:duration-200",
          )}
        >
          <p className="mb-2 text-sm font-semibold text-yellow-900">
            ⚠️ 경찰서 차적조회 결과 첨부 필요 *
          </p>
          <p className="text-[11px] text-yellow-800">
            의심 신호 {flags.length}개 — 관할 경찰서 차적조회 결과를 첨부해야
            도난 의심 항목이 통과됩니다.
          </p>
          <button
            type="button"
            onClick={() => setValue("policeReport", !policeReport)}
            className={cn(
              "mt-2 rounded-md border px-3 py-1 text-xs font-medium",
              policeReport
                ? "border-green-300 bg-white text-green-700"
                : "border-yellow-300 bg-white text-yellow-800 hover:bg-yellow-50",
            )}
          >
            {policeReport ? (
              <>
                <Check size={12} className="mr-1 inline" aria-hidden />
                결과 첨부됨
              </>
            ) : (
              <>
                <UploadCloud size={12} className="mr-1 inline" aria-hidden />
                결과 파일 선택
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
