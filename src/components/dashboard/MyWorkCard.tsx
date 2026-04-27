"use client";

import { ClipboardList } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { MyWorkMetrics } from "@/types";

type Props = {
  metrics: MyWorkMetrics;
};

const COLOR_APPROVED = "#0284c7"; //   sky-600 — 승인 (정상 처리)
const COLOR_RESOLVED = "#16a34a"; //   green-600 — 차단 해소
const COLOR_EMPTY = "#e2e8f0"; //      slate-200 — 빈 상태

/**
 * "내 작업 현황" 카드 (메인 대시보드 신규 섹션).
 * 좌측: 오늘 처리 도넛 (승인 vs 차단 해소 비율)
 * 우측: 미처리 / 답 없는 요청 미니 카드
 *
 * docs/design/01-main-dashboard.md §⑥ 참고.
 */
export function MyWorkCard({ metrics }: Props) {
  const {
    todayProcessed,
    todayApproved,
    todayResolved,
    pendingCount,
    staleRequestCount,
  } = metrics;

  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 border-b px-4 py-3">
        <div className="flex items-center gap-2">
          <ClipboardList size={16} className="text-slate-700" aria-hidden />
          <h2 className="text-sm font-semibold text-slate-900">내 작업 현황</h2>
        </div>
        <span className="text-xs text-slate-500">회계 팀장</span>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <div className="grid h-full grid-cols-1 gap-4 md:grid-cols-2">
          <ProcessedDonut
            total={todayProcessed}
            approved={todayApproved}
            resolved={todayResolved}
          />
          <div className="grid grid-cols-1 gap-3">
            <MiniStat
              label="미처리"
              value={pendingCount}
              suffix="건"
              hint="아직 결정 안 한 건"
              tone={pendingCount > 0 ? "warning" : "muted"}
            />
            <MiniStat
              label="답 없는 요청"
              value={staleRequestCount}
              suffix="건"
              hint="5일째 ↑ — 재독촉 권장"
              tone={staleRequestCount > 0 ? "warning" : "muted"}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ─────────────────────────────────────────────────────────
// 좌측: 오늘 처리 도넛
// ─────────────────────────────────────────────────────────

type DonutProps = {
  total: number;
  approved: number;
  resolved: number;
};

function ProcessedDonut({ total, approved, resolved }: DonutProps) {
  // 데이터 0건이어도 도넛 외형 유지하도록 1로 padding
  const data =
    total > 0
      ? [
          { name: "승인", value: approved, color: COLOR_APPROVED },
          { name: "차단 해소", value: resolved, color: COLOR_RESOLVED },
        ]
      : [{ name: "빈 상태", value: 1, color: COLOR_EMPTY }];

  return (
    <div className="flex flex-col items-center justify-between gap-3">
      <span className="self-start text-xs font-medium text-slate-500">
        오늘 처리
      </span>
      <div className="relative h-[120px] w-[120px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              cx="50%"
              cy="50%"
              innerRadius={38}
              outerRadius={56}
              startAngle={90}
              endAngle={-270}
              stroke="none"
              isAnimationActive={false}
            >
              {data.map((entry, idx) => (
                <Cell key={idx} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        {/* 도넛 가운데 큰 숫자 */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[22px] font-bold leading-none tabular-nums text-slate-950">
            {total}
          </span>
          <span className="mt-0.5 text-[11px] text-slate-500">건</span>
        </div>
      </div>
      {/* 범례 — 승인·차단 해소 카운트 */}
      <div className="flex w-full items-center justify-around text-[11px] text-slate-600">
        <LegendDot label="승인" value={approved} color={COLOR_APPROVED} />
        <LegendDot label="차단 해소" value={resolved} color={COLOR_RESOLVED} />
      </div>
    </div>
  );
}

function LegendDot({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <span
        className="inline-block h-2 w-2 rounded-sm"
        style={{ backgroundColor: color }}
        aria-hidden
      />
      <span>{label}</span>
      <span className="font-semibold tabular-nums text-slate-800">{value}</span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 우측: 미처리 · 답 없는 요청 미니 stat
// ─────────────────────────────────────────────────────────

type MiniStatProps = {
  label: string;
  value: number;
  suffix?: string;
  hint?: string;
  tone: "warning" | "muted";
};

const MINI_BORDER: Record<MiniStatProps["tone"], string> = {
  warning: "border-l-yellow-500",
  muted: "border-l-slate-300",
};

function MiniStat({ label, value, suffix, hint, tone }: MiniStatProps) {
  return (
    <div
      className={cn(
        "flex h-full flex-col justify-center gap-1 rounded-md border border-slate-200 border-l-4 bg-white px-3 py-2.5",
        MINI_BORDER[tone],
      )}
    >
      <span className="text-xs font-medium text-slate-500">{label}</span>
      <div className="flex items-baseline gap-1">
        <span className="text-[20px] font-bold leading-none tabular-nums text-slate-950">
          {value}
        </span>
        {suffix && (
          <span className="text-xs font-medium text-slate-500">{suffix}</span>
        )}
      </div>
      {hint && <span className="text-[11px] text-slate-500">{hint}</span>}
    </div>
  );
}
