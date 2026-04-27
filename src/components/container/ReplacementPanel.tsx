"use client";

import { useState } from "react";
import { Lightbulb, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { formatKrw, formatVin } from "@/lib/format";
import { CONTAINER_SIZE_LABEL, type RecommendedReplacement } from "@/types";
import { ReplaceVehicleDialog } from "./ReplaceVehicleDialog";

type Props = {
  recommendations: RecommendedReplacement[];
  blockedVin: string | null;
  blockReason?: string;
};

/**
 * 대체 차량 추천 패널 (D3c).
 * 차단 차량을 대체할 후보를 사이즈 매칭 우선순위로 노출.
 */
export function ReplacementPanel({
  recommendations,
  blockedVin,
  blockReason,
}: Props) {
  const [picked, setPicked] = useState<RecommendedReplacement | null>(null);

  if (recommendations.length === 0 && blockedVin) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center gap-2 space-y-0 border-b px-4 py-3">
          <Lightbulb size={16} className="text-yellow-600" aria-hidden />
          <h3 className="text-sm font-semibold text-slate-900">
            대체 추천 차량이 없습니다
          </h3>
        </CardHeader>
        <CardContent className="px-4 py-4 text-sm text-slate-700">
          <p>같은 사이즈의 검증 완료 재고가 부족합니다.</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-600">
            <li>컨테이너 일정 1주 조정</li>
            <li>사이즈 조합 조정 (Small + Medium 혼합)</li>
            <li>매집 가속 요청</li>
          </ul>
        </CardContent>
      </Card>
    );
  }

  if (recommendations.length === 0) return null;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 border-b px-4 py-3">
        <div className="flex items-center gap-2">
          <Lightbulb size={16} className="text-yellow-600" aria-hidden />
          <h3 className="text-sm font-semibold text-slate-900">
            대체 투입 추천
          </h3>
        </div>
        <span className="text-xs text-slate-500">
          검증 완료 재고에서 사이즈 매칭
        </span>
      </CardHeader>
      <CardContent className="space-y-2 p-4">
        {recommendations.map((r) => (
          <div
            key={r.vin}
            className="flex items-center justify-between gap-3 rounded-md border bg-slate-50/60 p-3"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-sky-100 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-sky-700">
                  {r.rank}순위
                </span>
                <p className="truncate text-sm font-semibold text-slate-950">
                  {r.model}
                </p>
              </div>
              <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                {formatVin(r.vin, true)} · {CONTAINER_SIZE_LABEL[r.size]} ·{" "}
                <span className="tabular-nums">
                  {formatKrw(r.purchasePrice)}
                </span>
              </p>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setPicked(r)}
              className="shrink-0"
              disabled={!blockedVin}
            >
              <Plus size={12} aria-hidden />
              대체
            </Button>
          </div>
        ))}
      </CardContent>

      <ReplaceVehicleDialog
        blockedVin={blockedVin}
        blockReason={blockReason}
        candidate={picked}
        open={picked !== null}
        onOpenChange={(o) => !o && setPicked(null)}
      />
    </Card>
  );
}
