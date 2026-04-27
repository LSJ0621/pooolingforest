import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import type { ChecklistResult, VehicleChecklist } from "@/types";

type Props = {
  result: ChecklistResult;
  checklist: VehicleChecklist;
};

/**
 * 체크리스트 패널 상단 종합 배너.
 * 검증완료/주의필요/차단 결과 + 카운트 한 줄 요약.
 */
export function ChecklistSummaryBanner({ result, checklist }: Props) {
  const blockCount = checklist.required.filter(
    (i) => i.status === "BLOCK" || i.status === "PENDING",
  ).length;
  const warnCount = checklist.optional.filter((i) => i.status === "WARN").length;

  if (result === "BLOCKED") {
    return (
      <div className="flex items-start gap-2.5 rounded-md border border-red-200 bg-red-50 px-4 py-3">
        <XCircle size={16} className="mt-0.5 shrink-0 text-red-600" aria-hidden />
        <div className="text-sm">
          <p className="font-semibold text-red-900">
            차단 — 필수 항목 {blockCount}건 보완 필요
          </p>
          <p className="mt-0.5 text-xs text-red-700">
            보완 완료 후 자동 재검증되며 회계 릴리즈 승인이 가능해집니다.
          </p>
        </div>
      </div>
    );
  }

  if (result === "WARNING") {
    return (
      <div className="flex items-start gap-2.5 rounded-md border border-yellow-200 bg-yellow-50 px-4 py-3">
        <AlertTriangle
          size={16}
          className="mt-0.5 shrink-0 text-yellow-600"
          aria-hidden
        />
        <div className="text-sm">
          <p className="font-semibold text-yellow-900">
            주의 필요 — {warnCount}건 회계 확인 후 릴리즈 승인 가능
          </p>
          <p className="mt-0.5 text-xs text-yellow-700">
            필수 항목은 모두 통과. 주의 항목 검토 후 [릴리즈 승인]을 결정합니다.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-2.5 rounded-md border border-green-200 bg-green-50 px-4 py-3">
      <CheckCircle2
        size={16}
        className="mt-0.5 shrink-0 text-green-600"
        aria-hidden
      />
      <div className="text-sm">
        <p className="font-semibold text-green-900">
          검증 완료 — 즉시 릴리즈 승인 가능
        </p>
        <p className="mt-0.5 text-xs text-green-700">
          필수 8개 통과 · 주의 항목 없음. 우측 상단 [✅ 릴리즈 승인] 클릭.
        </p>
      </div>
    </div>
  );
}
