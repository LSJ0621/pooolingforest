"use client";

import { ListChecks, ShieldAlert } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import type { ChecklistResult, VehicleChecklist } from "@/types";
import { ChecklistItemRow } from "./ChecklistItemRow";
import { ChecklistSummaryBanner } from "./ChecklistSummaryBanner";

type Props = {
  result: ChecklistResult;
  checklist: VehicleChecklist;
};

/**
 * 차량 상세 우측 메인 — 13개 선적 전 체크리스트 패널.
 * - 상단 종합 배너
 * - 진행률 바 (passCount / 13)
 * - 필수 8 + 주의 5
 *
 * docs/design/02-vehicle-detail.md §④ 참고.
 */
export function ChecklistPanel({ result, checklist }: Props) {
  const all = [...checklist.required, ...checklist.optional];
  const passCount = all.filter((i) => i.status === "PASS").length;
  const total = all.length;
  const passPct = Math.round((passCount / total) * 100);

  return (
    <Card className="flex flex-col overflow-hidden">
      <CardHeader className="space-y-3 border-b px-5 py-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ListChecks size={16} className="text-slate-700" aria-hidden />
            <h2 className="text-sm font-semibold text-slate-900">
              선적 전 체크리스트
            </h2>
          </div>
          <span className="text-xs tabular-nums text-slate-600">
            진행 <span className="font-semibold text-slate-900">{passCount}</span>
            <span className="text-slate-400">/{total}</span>
          </span>
        </div>
        <Progress value={passPct} className="h-1.5" />
      </CardHeader>

      <CardContent className="space-y-5 px-5 py-5">
        <ChecklistSummaryBanner result={result} checklist={checklist} />

        {/* 필수 차단 항목 */}
        <section>
          <div className="mb-2 flex items-center justify-between">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600">
              <ShieldAlert size={12} className="text-red-500" aria-hidden />
              필수 차단 항목
            </p>
            <span className="text-[11px] text-slate-500 tabular-nums">
              {checklist.required.filter((i) => i.status === "PASS").length}/
              {checklist.required.length}
            </span>
          </div>
          <div className="overflow-hidden rounded-md border">
            {checklist.required.map((item, i) => (
              <div
                key={item.id}
                className={i > 0 ? "border-t border-slate-100" : ""}
              >
                <ChecklistItemRow item={item} />
              </div>
            ))}
          </div>
        </section>

        <Separator />

        {/* 주의 항목 */}
        <section>
          <div className="mb-2 flex items-center justify-between">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600">
              <ShieldAlert size={12} className="text-yellow-500" aria-hidden />
              주의 항목
            </p>
            <span className="text-[11px] text-slate-500 tabular-nums">
              {checklist.optional.filter((i) => i.status === "PASS").length}/
              {checklist.optional.length}
            </span>
          </div>
          <div className="overflow-hidden rounded-md border">
            {checklist.optional.map((item, i) => (
              <div
                key={item.id}
                className={i > 0 ? "border-t border-slate-100" : ""}
              >
                <ChecklistItemRow
                  item={item}
                  onConfirm={() =>
                    toast.success(`"${item.name}" 확인 처리됨 (Mock)`)
                  }
                />
              </div>
            ))}
          </div>
        </section>
      </CardContent>
    </Card>
  );
}
