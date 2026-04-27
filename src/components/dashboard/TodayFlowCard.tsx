"use client";

import { CalendarDays } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { TodayFlowMetrics } from "@/types";

type Props = {
  metrics: TodayFlowMetrics;
  /** 헤더 우측 표시 — 오늘 날짜 (YYYY.MM.DD) */
  todayLabel?: string;
};

/** 차트용 색상 — 디자인 시스템 신호등 토큰 -600 핵심 색상.
 *  recharts는 stroke/fill 에 className 사용 불가. lib/status.ts 의 토큰 의도와 동일. */
const COLOR_TODAY = "#0284c7"; //   sky-600 (오늘)
const COLOR_YESTERDAY = "#cbd5e1"; // slate-300 (어제, 옅게)

/**
 * "오늘의 흐름" 카드 — 그룹드 막대 차트.
 *
 * 어제 vs 오늘을 4개 항목(매집/검증/승인/차단)에서 나란히 비교.
 * 회계 팀장이 "어제보다 활발한가/정체됐나" 를 시각으로 즉시 파악.
 *
 * docs/design/01-main-dashboard.md §⑤ 참고.
 */
export function TodayFlowCard({ metrics, todayLabel }: Props) {
  const { yesterday } = metrics;

  // 차트 데이터 — 4개 카테고리 × (오늘, 어제) 2시리즈
  const data = [
    { name: "매집 등록", today: metrics.registered, yesterday: yesterday.registered },
    { name: "검증 완료", today: metrics.verified, yesterday: yesterday.verified },
    { name: "릴리즈 승인", today: metrics.released, yesterday: yesterday.released },
    { name: "차단 발생", today: metrics.blocked, yesterday: yesterday.blocked },
  ];

  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 border-b px-4 py-3">
        <div className="flex items-center gap-2">
          <CalendarDays size={16} className="text-slate-700" aria-hidden />
          <h2 className="text-sm font-semibold text-slate-900">오늘의 흐름</h2>
        </div>
        <div className="flex items-center gap-3">
          <Legend label="오늘" color={COLOR_TODAY} />
          <Legend label="어제" color={COLOR_YESTERDAY} />
          {todayLabel && (
            <span className="text-xs tabular-nums text-slate-500">
              {todayLabel}
            </span>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <div className="h-[220px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 8, right: 8, bottom: 4, left: -12 }}
              barCategoryGap="20%"
              barGap={4}
            >
              <CartesianGrid stroke="#e2e8f0" vertical={false} strokeDasharray="3 3" />
              <XAxis
                dataKey="name"
                tick={{ fill: "#475569", fontSize: 12 }}
                tickLine={false}
                axisLine={{ stroke: "#cbd5e1" }}
              />
              <YAxis
                tick={{ fill: "#94a3b8", fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                allowDecimals={false}
                width={32}
              />
              <Tooltip
                cursor={{ fill: "rgba(148,163,184,0.1)" }}
                contentStyle={{
                  fontSize: 12,
                  borderRadius: 6,
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
                }}
                formatter={(value) => [`${value}대`, ""]}
                labelStyle={{ fontWeight: 600, color: "#0f172a" }}
              />
              <Bar dataKey="yesterday" name="어제" fill={COLOR_YESTERDAY} radius={[3, 3, 0, 0]} />
              <Bar dataKey="today" name="오늘" fill={COLOR_TODAY} radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

function Legend({ label, color }: { label: string; color: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span
        className="inline-block h-2 w-2 rounded-sm"
        style={{ backgroundColor: color }}
        aria-hidden
      />
      <span className="text-xs text-slate-600">{label}</span>
    </div>
  );
}
