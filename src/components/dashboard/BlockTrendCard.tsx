"use client";

import { TrendingDown, TrendingUp } from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { BlockTrendPoint } from "@/types";

type Props = {
  /** 일자별 차단 발생 건수 — 시간순(왼=오래된, 오른=오늘) */
  data: BlockTrendPoint[];
};

const COLOR_LINE = "#dc2626"; //   red-600 — 차단(위험) 톤
const COLOR_DOT = "#dc2626";

/**
 * 차단 추이 카드 — 14일치 일별 신규 차단 발생 건수 꺾은선 차트.
 *
 * 회계 팀장이 "차단이 늘고 있는지/줄고 있는지" 한눈에 파악.
 * 어제 대비 증감을 헤더 우측에 같이 표시.
 *
 * docs/design/01-main-dashboard.md §⑤ 참고.
 */
export function BlockTrendCard({ data }: Props) {
  // 차트 X축 라벨용 — YYYY-MM-DD → MM/DD
  const series = data.map((p) => ({
    label: formatLabel(p.date),
    fullDate: p.date,
    count: p.count,
  }));

  // 어제 대비 증감 (마지막 vs 마지막-1)
  const last = data.at(-1)?.count ?? 0;
  const prev = data.at(-2)?.count ?? 0;
  const diff = last - prev;

  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 border-b px-4 py-3">
        <div className="flex items-center gap-2">
          <TrendingUp size={16} className="text-red-600" aria-hidden />
          <h2 className="text-sm font-semibold text-slate-900">
            차단 발생 추이
          </h2>
          <span className="text-xs text-slate-500">최근 14일</span>
        </div>
        <DiffBadge diff={diff} />
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <div className="h-[220px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={series}
              margin={{ top: 8, right: 8, bottom: 4, left: -12 }}
            >
              <CartesianGrid stroke="#e2e8f0" vertical={false} strokeDasharray="3 3" />
              <XAxis
                dataKey="label"
                tick={{ fill: "#475569", fontSize: 11 }}
                tickLine={false}
                axisLine={{ stroke: "#cbd5e1" }}
                interval={1}
              />
              <YAxis
                tick={{ fill: "#94a3b8", fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                allowDecimals={false}
                width={28}
                domain={[0, "dataMax + 1"]}
              />
              <Tooltip
                cursor={{ stroke: "#cbd5e1", strokeWidth: 1, strokeDasharray: "3 3" }}
                contentStyle={{
                  fontSize: 12,
                  borderRadius: 6,
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
                }}
                formatter={(value) => [`${value}대`, "차단"]}
                labelFormatter={(_, payload) => {
                  const full = payload?.[0]?.payload?.fullDate as string | undefined;
                  return full ?? "";
                }}
                labelStyle={{ fontWeight: 600, color: "#0f172a" }}
              />
              <Line
                type="monotone"
                dataKey="count"
                stroke={COLOR_LINE}
                strokeWidth={2}
                dot={{ r: 3, fill: COLOR_DOT, strokeWidth: 0 }}
                activeDot={{ r: 5, fill: COLOR_DOT, strokeWidth: 0 }}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

// ─────────────────────────────────────────────────────────
// 어제 대비 증감 뱃지
// ─────────────────────────────────────────────────────────

function DiffBadge({ diff }: { diff: number }) {
  if (diff === 0) {
    return (
      <span className="text-xs font-medium tabular-nums text-slate-500">
        어제 대비 변화 없음
      </span>
    );
  }
  const positive = diff > 0;
  const Icon = positive ? TrendingUp : TrendingDown;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium tabular-nums",
        positive
          ? "border-red-200 bg-red-50 text-red-700"
          : "border-green-200 bg-green-50 text-green-700",
      )}
    >
      <Icon size={11} aria-hidden />
      <span>
        어제 대비 {positive ? "+" : ""}
        {diff}건
      </span>
    </span>
  );
}

// ─────────────────────────────────────────────────────────
// 헬퍼
// ─────────────────────────────────────────────────────────

/** "2026-04-27" → "04/27" */
function formatLabel(iso: string): string {
  const [, mm, dd] = iso.split("-");
  return `${mm}/${dd}`;
}
