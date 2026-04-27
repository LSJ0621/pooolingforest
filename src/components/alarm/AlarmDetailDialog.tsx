"use client";

import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { findMockVehicle } from "@/lib/mock";
import { formatDate, formatRelativeTime, formatVin } from "@/lib/format";
import { cn } from "@/lib/utils";
import { alarmLevelVisual, toneText } from "@/lib/status";
import type { Alarm } from "@/types";

type Props = {
  alarm: Alarm | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

/**
 * 알림 상세 다이얼로그.
 * URGENT·INFO 모두 사용. 차량 연계가 있으면 [차량 상세로 →] 라우팅 버튼 노출.
 *
 * docs/design/01-main-dashboard.md §② 알람 단계 정의 참고.
 */
export function AlarmDetailDialog({ alarm, open, onOpenChange }: Props) {
  if (!alarm) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md" />
      </Dialog>
    );
  }

  const visual = alarmLevelVisual[alarm.level];
  const Icon = visual.icon;
  const vehicle = alarm.targetVin ? findMockVehicle(alarm.targetVin) : undefined;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-start gap-2 text-base font-semibold text-slate-950">
            <Icon
              size={18}
              className={cn(toneText[visual.tone], "mt-0.5 shrink-0")}
              aria-hidden
            />
            <span className="leading-snug">{alarm.title}</span>
          </DialogTitle>
          <DialogDescription className="flex flex-wrap items-center gap-x-2 gap-y-0.5 pt-0.5 text-xs text-slate-500">
            <span className={cn("font-medium", toneText[visual.tone])}>
              {visual.label}
            </span>
            <span aria-hidden>·</span>
            <span>{formatRelativeTime(alarm.triggeredAt)}</span>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          {/* 차량 정보 (targetVin 이 있을 때만) */}
          {alarm.targetVin && (
            <DetailBlock label="대상 차량">
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-[13px] text-slate-900">
                  {formatVin(alarm.targetVin)}
                </span>
                {vehicle && (
                  <span className="text-sm text-slate-700">
                    {vehicle.model}{" "}
                    <span className="text-xs text-slate-500">{vehicle.year}</span>
                  </span>
                )}
              </div>
            </DetailBlock>
          )}

          {/* 현재 상태 / 요청 메시지 — level에 따라 라벨 분기 */}
          {alarm.currentState && (
            <DetailBlock
              label={alarm.level === "SALES" ? "요청 메시지" : "현재 상태"}
            >
              <p className="text-sm leading-relaxed text-slate-800">
                {alarm.currentState}
              </p>
            </DetailBlock>
          )}

          {/* 필요 조치 */}
          {alarm.requiredAction && (
            <DetailBlock label="필요 조치">
              <p className="text-sm leading-relaxed text-slate-800">
                {alarm.requiredAction}
              </p>
            </DetailBlock>
          )}

          {/* 외부 신호 출처 (source.kind 기반) */}
          <DetailBlock label="감지 출처">
            <p className="text-xs text-slate-600">{describeSource(alarm)}</p>
          </DetailBlock>

          {/* 발생 시각 (정확한 타임스탬프) */}
          <DetailBlock label="발생 시각">
            <p className="text-xs tabular-nums text-slate-600">
              {formatDate(alarm.triggeredAt)}{" "}
              {alarm.triggeredAt.includes("T")
                ? alarm.triggeredAt.slice(11, 16)
                : ""}
            </p>
          </DetailBlock>
        </div>

        <DialogFooter className="flex flex-row justify-between gap-2 sm:justify-between">
          <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
            닫기
          </Button>
          {alarm.targetVin && (
            <Link
              href={`/vehicles/${alarm.targetVin}`}
              onClick={() => onOpenChange(false)}
              className={cn(
                buttonVariants({ size: "sm" }),
                "bg-sky-700 text-white hover:bg-sky-800",
              )}
            >
              <ExternalLink size={14} aria-hidden />
              차량 상세로
              <ArrowRight size={14} className="ml-0.5" aria-hidden />
            </Link>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─────────────────────────────────────────────────────────
// 헬퍼
// ─────────────────────────────────────────────────────────

function DetailBlock({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-md border border-slate-200 bg-slate-50/50 px-3 py-2">
      <div className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
        {label}
      </div>
      <div className="mt-1">{children}</div>
    </div>
  );
}

/** 알람 source.kind → 한국어 외부 신호 출처 라벨 */
function describeSource(alarm: Alarm): string {
  const { source } = alarm;
  switch (source.kind) {
    case "REQUIRED_CHECKLIST":
      return `필수 체크리스트 항목 (${source.itemId})`;
    case "OPTIONAL_CHECKLIST":
      return `주의 체크리스트 항목 (${source.itemId})`;
    case "TIME":
      return source.reason === "EXPORT_DECLARATION_DEADLINE"
        ? "수출신고 일정 (시간 알림)"
        : "외부감사 일정 (시간 알림)";
    case "SYSTEM":
      return source.reason === "DEDUCTION_LIMIT"
        ? "시스템 — 분기 한도 모니터"
        : "시스템 — 사용자 권한";
    case "SALES_REQUEST": {
      // 영업팀 긴급요청 — 요청자·팀·관련 이슈 노출
      const issue = source.relatedIssue ? ` · ${source.relatedIssue}` : "";
      return `영업팀 긴급요청 — ${source.requesterName} (${source.requesterTeam})${issue}`;
    }
  }
}
