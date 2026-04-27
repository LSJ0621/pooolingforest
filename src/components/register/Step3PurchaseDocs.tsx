"use client";

import { useFormContext } from "react-hook-form";
import { Check, Clock, UploadCloud } from "lucide-react";
import { cn } from "@/lib/utils";
import type { VehicleRegisterFormValues } from "@/lib/forms/vehicle-register-schema";

const DOCS = [
  { key: "docContract" as const, title: "매매계약서", required: true },
  {
    key: "docVehicleRegistration" as const,
    title: "자동차등록증",
    required: true,
  },
  { key: "docIdCard" as const, title: "매도인 신분증", required: true },
  {
    key: "docTransferReceipt" as const,
    title: "이체영수증",
    required: true,
  },
  {
    key: "docOwnershipTransfer" as const,
    title: "이전등록 (1~3일 후 자동)",
    required: false,
  },
];

/**
 * Step 3 — 매입 증빙 5종 업로드.
 * Mock 환경에서는 토글 (실제 첨부 흉내). 4종 필수, 이전등록은 자동 처리 안내.
 */
export function Step3PurchaseDocs() {
  const { watch, setValue } = useFormContext<VehicleRegisterFormValues>();
  const have = DOCS.filter((d) => watch(d.key)).length;
  const required = DOCS.filter((d) => d.required).length;
  const haveRequired = DOCS.filter((d) => d.required && watch(d.key)).length;

  return (
    <div className="space-y-4">
      <p className="rounded-md border bg-yellow-50 px-3 py-2 text-xs text-yellow-800">
        💡 매도인이 협조적인 매집 현장에서 5종을 모두 받으세요. (이전등록은
        차량등록사업소 처리 후 자동 첨부)
      </p>

      <p className="text-sm text-slate-600">
        진행{" "}
        <span className="font-semibold text-slate-900 tabular-nums">
          {haveRequired}
        </span>
        /{required} 필수 ·{" "}
        <span className="font-semibold text-slate-900 tabular-nums">
          {have}
        </span>
        /5 전체
      </p>

      <ul className="space-y-2">
        {DOCS.map((doc) => {
          const done = watch(doc.key) === true;
          const isAutoOnly = doc.key === "docOwnershipTransfer";

          return (
            <li
              key={doc.key}
              className={cn(
                "rounded-md border p-3 transition-colors",
                done
                  ? "border-green-300 bg-green-50/60"
                  : isAutoOnly
                    ? "border-slate-200 bg-slate-50/60"
                    : "border-dashed border-slate-300 bg-white",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  {done ? (
                    <Check size={16} className="text-green-600" aria-hidden />
                  ) : isAutoOnly ? (
                    <Clock size={16} className="text-slate-400" aria-hidden />
                  ) : (
                    <UploadCloud
                      size={16}
                      className="text-slate-400"
                      aria-hidden
                    />
                  )}
                  <span
                    className={cn(
                      "text-sm",
                      done ? "font-medium text-slate-900" : "text-slate-700",
                    )}
                  >
                    {doc.title}
                    {doc.required && (
                      <span className="ml-1 text-red-500">*</span>
                    )}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setValue(doc.key, !done)}
                  className={cn(
                    "rounded-md border px-3 py-1 text-xs font-medium transition-colors",
                    done
                      ? "border-green-300 bg-white text-green-700 hover:bg-green-50"
                      : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50",
                  )}
                >
                  {done ? "첨부됨 (제거)" : "파일 선택"}
                </button>
              </div>
              {isAutoOnly && !done && (
                <p className="mt-1.5 pl-7 text-[11px] text-slate-500">
                  차량등록사업소 처리 후 1~3일 내 시스템이 자동으로 첨부합니다.
                  필요 시 수동 첨부 가능.
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
