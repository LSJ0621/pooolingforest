"use client";

import { Check } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export type StepInfo = {
  num: number;
  title: string;
  preview?: string;
};

type Props = {
  steps: StepInfo[];
  current: number;
  completed: Set<number>;
  onJump: (step: number) => void;
  autoSavedAt?: string;
};

/**
 * 좌측 진행 사이드바 (D4a).
 * 완료 단계 클릭으로 이동, 미완 단계는 비활성.
 */
export function StepSidebar({
  steps,
  current,
  completed,
  onJump,
  autoSavedAt,
}: Props) {
  const pct = Math.round((completed.size / steps.length) * 100);

  return (
    <Card className="sticky top-6 h-fit">
      <CardHeader className="border-b px-4 py-3">
        <h2 className="text-sm font-semibold text-slate-900">매집 등록 진행</h2>
      </CardHeader>
      <CardContent className="space-y-3 p-4">
        <ul className="space-y-1">
          {steps.map((s) => {
            const isDone = completed.has(s.num);
            const isCurrent = s.num === current;
            const canJump = isDone;

            return (
              <li key={s.num}>
                <button
                  type="button"
                  onClick={() => canJump && onJump(s.num)}
                  disabled={!canJump && !isCurrent}
                  className={cn(
                    "flex w-full items-start gap-2.5 rounded-md border-l-4 px-2.5 py-2 text-left text-sm transition-colors",
                    isCurrent && "border-l-sky-600 bg-sky-50",
                    isDone &&
                      !isCurrent &&
                      "border-l-green-500 hover:bg-slate-50",
                    !isDone &&
                      !isCurrent &&
                      "border-l-transparent text-slate-400",
                    canJump && "cursor-pointer",
                    !canJump && !isCurrent && "cursor-default",
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold",
                      isDone && "bg-green-600 text-white",
                      isCurrent && !isDone && "bg-sky-700 text-white",
                      !isDone && !isCurrent && "bg-slate-200 text-slate-500",
                    )}
                  >
                    {isDone ? <Check size={11} aria-hidden /> : s.num}
                  </span>
                  <span className="flex-1">
                    <span
                      className={cn(
                        "block font-medium",
                        isCurrent ? "text-sky-700" : "text-slate-900",
                        !isDone && !isCurrent && "text-slate-500",
                      )}
                    >
                      {s.title}
                    </span>
                    {s.preview && (
                      <span className="block text-[11px] text-slate-500">
                        {s.preview}
                      </span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="border-t pt-3">
          <p className="mb-1 text-[11px] text-slate-500">
            진행률 <span className="tabular-nums">{pct}%</span>
          </p>
          <Progress value={pct} className="h-1.5" />
        </div>

        {autoSavedAt && (
          <p className="text-[11px] text-slate-400">⏱ {autoSavedAt}</p>
        )}
      </CardContent>
    </Card>
  );
}
