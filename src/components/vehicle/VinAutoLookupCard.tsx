"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  Radar,
  ShieldAlert,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  toneBgSoft,
  toneBorder,
  toneText,
  type StatusTone,
} from "@/lib/status";
import type { VinLookupResult } from "@/types";

type Props = {
  /** Server 에서 미리 조회해 props 로 전달한 mock 결과 */
  result: VinLookupResult;
};

/** 조회 시뮬레이션 시간 — 사용자 요구사항대로 1.5초 */
const SIMULATED_LOOKUP_MS = 1500;

/**
 * VIN 자동 조회 카드.
 *
 * 차량 상세 페이지 진입 직후 1.5초간 스피너로 "조회 중" 을 보이고,
 * `result` props 의 mock 결과를 두 줄(압류·도난)로 노출.
 *
 * 차량의 `verification.lienCheck` 와는 별개로 "지금 시점" 결과를 보여주므로
 * 검증 통과 차량이라도 신규 압류·도난이 잡히고, 차단 차량이라도 정상화될 수 있다.
 */
export function VinAutoLookupCard({ result }: Props) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 페이지 진입 시 1.5초 후 결과 노출
    const timer = setTimeout(() => setLoading(false), SIMULATED_LOOKUP_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-2 space-y-0 border-b px-5 py-3">
        <Radar size={16} className="text-sky-700" aria-hidden />
        <h2 className="text-sm font-semibold text-slate-900">VIN 자동 조회</h2>
        <span className="ml-auto text-[11px] font-normal text-slate-500">
          자동차365 · 카히스토리
        </span>
      </CardHeader>
      <CardContent className="space-y-2 px-5 py-4">
        {loading ? <LoadingState /> : <ResultRows result={result} />}
      </CardContent>
    </Card>
  );
}

// ─────────────────────────────────────────────────────────
// 로딩 상태
// ─────────────────────────────────────────────────────────

function LoadingState() {
  return (
    <div className="flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-600">
      <Loader2
        size={16}
        className="shrink-0 animate-spin text-sky-700"
        aria-hidden
      />
      <span>VIN 기준 압류·도난 자동 조회 중…</span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 결과 행 2개
// ─────────────────────────────────────────────────────────

function ResultRows({ result }: { result: VinLookupResult }) {
  const lien = lienVisual(result.lien.status);
  const theft = theftVisual(result.theft.status);
  return (
    <>
      <ResultRow
        label="압류·저당"
        tone={lien.tone}
        icon={lien.icon}
        statusLabel={lien.label}
        detail={result.lien.detail}
      />
      <ResultRow
        label="도난"
        tone={theft.tone}
        icon={theft.icon}
        statusLabel={theft.label}
        detail={result.theft.detail}
      />
    </>
  );
}

type ResultRowProps = {
  label: string;
  tone: StatusTone;
  icon: LucideIcon;
  statusLabel: string;
  detail: string;
};

function ResultRow({
  label,
  tone,
  icon: Icon,
  statusLabel,
  detail,
}: ResultRowProps) {
  return (
    <div
      className={cn(
        "flex items-start gap-2.5 rounded-md border px-3 py-2.5",
        toneBgSoft[tone],
        toneBorder[tone],
      )}
    >
      <Icon
        size={16}
        className={cn("mt-0.5 shrink-0", toneText[tone])}
        aria-hidden
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-medium text-slate-700">{label}</span>
          <span className={cn("font-semibold", toneText[tone])}>
            {statusLabel}
          </span>
        </div>
        <p className="mt-0.5 text-xs leading-relaxed text-slate-700">
          {detail}
        </p>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 상태 → tone/icon/라벨 매핑
// ─────────────────────────────────────────────────────────

function lienVisual(status: VinLookupResult["lien"]["status"]) {
  switch (status) {
    case "FOUND":
      return {
        tone: "destructive" as StatusTone,
        icon: ShieldAlert,
        label: "압류·저당 발견",
      };
    case "PENDING":
      return {
        tone: "warning" as StatusTone,
        icon: Clock,
        label: "조회 진행 중",
      };
    case "NONE":
    default:
      return {
        tone: "success" as StatusTone,
        icon: CheckCircle2,
        label: "이상 없음",
      };
  }
}

function theftVisual(status: VinLookupResult["theft"]["status"]) {
  switch (status) {
    case "WANTED":
      return {
        tone: "destructive" as StatusTone,
        icon: XCircle,
        label: "도난 수배",
      };
    case "PENDING":
      return {
        tone: "warning" as StatusTone,
        icon: Clock,
        label: "조회 진행 중",
      };
    case "CLEAR":
    default:
      return {
        tone: "success" as StatusTone,
        icon: CheckCircle2,
        label: "이상 없음",
      };
  }
}
