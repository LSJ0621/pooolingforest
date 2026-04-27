"use client";

import { ClipboardList } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { MyWorkMetrics } from "@/types";

type Props = {
  metrics: MyWorkMetrics;
};

// 디자인 시스템 신호등 색상 — recharts 는 className 지원이 없어 hex 직접 지정.
const COLOR_APPROVED = "#0284c7"; //  sky-600   — 승인 (정상 처리)
const COLOR_RESOLVED = "#16a34a"; //  green-600 — 차단 해소
const COLOR_PENDING = "#ca8a04"; //   yellow-600 — 미처리 (주의)

/**
 * "내 작업 현황" 카드 — 막대 그래프.
 * 승인 / 차단 해소 / 미처리 3개 카운터를 한 차트에 비교.
 *
 * docs/design/01-main-dashboard.md §⑥ 참고.
 */
export function MyWorkCard({ metrics }: Props) {
  const { todayApproved, todayResolved, pendingCount } = metrics;

  const data = [
    { name: "승인", value: todayApproved, fill: COLOR_APPROVED },
    { name: "차단 해소", value: todayResolved, fill: COLOR_RESOLVED },
    { name: "미처리", value: pendingCount, fill: COLOR_PENDING },
  ];

  // Y축을 깔끔한 정수 5등분으로 만들어 dashed 그리드가 균등 간격이 되도록.
  // 최소 10까지는 보이게, 그 이상이면 5의 배수로 올림.
  const dataMax = Math.max(...data.map((d) => d.value));
  const yMax = dataMax <= 10 ? 10 : Math.ceil(dataMax / 5) * 5;
  const yStep = yMax / 5;
  const yTicks = [0, yStep, yStep * 2, yStep * 3, yStep * 4, yMax];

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
        <div className="h-[220px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 8, right: 8, bottom: 4, left: -12 }}
              barCategoryGap="30%"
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
                width={36}
                domain={[0, yMax]}
                ticks={yTicks}
              />
              <Tooltip
                cursor={{ fill: "rgba(148,163,184,0.1)" }}
                contentStyle={{
                  fontSize: 12,
                  borderRadius: 6,
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
                }}
                formatter={(value) => [`${value}건`, ""]}
                labelStyle={{ fontWeight: 600, color: "#0f172a" }}
              />
              <Bar dataKey="value" radius={[3, 3, 0, 0]}>
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
