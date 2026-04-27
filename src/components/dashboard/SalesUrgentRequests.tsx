"use client";

import Link from "next/link";
import { useState } from "react";
import { AlertTriangle, ArrowRight, Inbox } from "lucide-react";
import { toast } from "sonner";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { formatRelativeTime, formatVin } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { SalesUrgentRequest } from "@/types";

type Props = {
  requests: SalesUrgentRequest[];
};

/**
 * 영업팀 긴급 처리 요청 카드 (메인 대시보드 신규 섹션).
 * 영업 담당자가 차단·주의 차량에 대해 회계에게 직접 보낸 처리 요청 메시지를 모음.
 *
 * - VIN 클릭 → 차량 상세
 * - [상세] → 차량 상세
 * - [확인] → 토스트 + 클라이언트 상태에서 행 제거 (Mock 단계, 새로고침 시 복원)
 *
 * docs/design/01-main-dashboard.md §④ 참고.
 */
export function SalesUrgentRequests({ requests }: Props) {
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set());

  const visible = requests.filter((r) => !dismissedIds.has(r.id));

  const handleAcknowledge = (id: string, requesterName: string) => {
    setDismissedIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    toast.success(`${requesterName}님의 요청을 확인 처리했습니다.`);
  };

  return (
    <Card className="overflow-hidden border-l-4 border-l-amber-500">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 border-b bg-amber-50/60 px-4 py-3">
        <div className="flex items-center gap-2">
          <AlertTriangle size={16} className="text-amber-700" aria-hidden />
          <h2 className="text-sm font-semibold text-slate-900">
            영업팀 긴급 처리 요청
          </h2>
          <span className="text-xs font-medium tabular-nums text-amber-700">
            ({visible.length}건)
          </span>
        </div>
        <Link
          href="/"
          className="text-xs font-medium text-sky-700 hover:text-sky-800"
        >
          전체 보기 →
        </Link>
      </CardHeader>
      <CardContent className="p-0">
        {visible.length === 0 ? <EmptyState /> : <RequestList
          requests={visible}
          onAcknowledge={handleAcknowledge}
        />}
      </CardContent>
    </Card>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center gap-2 px-4 py-10 text-center">
      <Inbox size={28} className="text-slate-300" aria-hidden />
      <p className="text-sm text-slate-500">
        현재 영업팀의 긴급 처리 요청이 없습니다.
      </p>
    </div>
  );
}

type RequestListProps = {
  requests: SalesUrgentRequest[];
  onAcknowledge: (id: string, requesterName: string) => void;
};

function RequestList({ requests, onAcknowledge }: RequestListProps) {
  return (
    <ul className="divide-y divide-slate-100">
      {requests.map((req) => (
        <li
          key={req.id}
          className="flex items-start gap-3 px-4 py-3 transition-colors hover:bg-slate-50"
        >
          {/* VIN + 요청자 (좌측 식별 영역) */}
          <div className="flex w-[180px] shrink-0 flex-col gap-0.5">
            <Link
              href={`/vehicles/${req.vin}`}
              className="font-mono text-[13px] font-medium tracking-tight text-slate-900 hover:text-sky-700"
            >
              {formatVin(req.vin, true)}
            </Link>
            <span className="text-xs text-slate-600">
              {req.requesterName}
              <span className="ml-1 text-[11px] text-slate-400">
                · {req.requesterTeam}
              </span>
            </span>
          </div>

          {/* 메시지 + 관련 이슈 (가운데, 가변폭) */}
          <div className="min-w-0 flex-1">
            <p className="text-sm leading-relaxed text-slate-800 line-clamp-2">
              {req.message}
            </p>
            {req.relatedIssue && (
              <p
                className={cn(
                  "mt-1 inline-block rounded-sm bg-slate-100 px-1.5 py-0.5",
                  "text-[11px] font-medium text-slate-600",
                )}
              >
                {req.relatedIssue}
              </p>
            )}
          </div>

          {/* 시간 + 액션 (우측) */}
          <div className="flex shrink-0 flex-col items-end gap-1.5">
            <span className="text-[11px] text-slate-500">
              {formatRelativeTime(req.requestedAt)}
            </span>
            <div className="flex items-center gap-1.5">
              <Link
                href={`/vehicles/${req.vin}`}
                className={cn(
                  buttonVariants({ size: "sm", variant: "outline" }),
                  "h-7 px-2 text-xs",
                )}
              >
                상세 <ArrowRight size={12} className="ml-0.5" aria-hidden />
              </Link>
              <Button
                size="sm"
                variant="ghost"
                className="h-7 px-2 text-xs"
                onClick={() => onAcknowledge(req.id, req.requesterName)}
              >
                확인
              </Button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
