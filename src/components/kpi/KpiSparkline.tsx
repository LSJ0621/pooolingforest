"use client";

import { Area, AreaChart, ResponsiveContainer } from "recharts";
import type { StatusTone } from "@/lib/status";

type Props = {
  /** 7일 추세 — 왼쪽이 오래됨, 오른쪽이 오늘 */
  data: number[];
  /** 라인·면 색상 톤 — KPI 카드 톤과 일치시킴 */
  tone: StatusTone;
};

/** tone → stroke/fill 색상. CSS 토큰 대신 hex 직접 지정한 이유:
 *  recharts는 className으로 stroke를 못 받고, currentColor도 SVG 자식 요소엔
 *  안 통해 부모로 색을 전파할 수 없다. 디자인 시스템 토큰의 핵심 색상값(slate/sky/red 등의
 *  -600)을 그대로 가져와 한 곳에 모아 둔다. 인라인 색상 사용 금지 규칙은 일반 컴포넌트에
 *  적용되며, 여기는 데이터 시각화 라이브러리 한정 예외 (lib/status.ts와 동일 의도). */
const TONE_HEX: Record<StatusTone, string> = {
  success: "#16a34a", //  green-600
  warning: "#ca8a04", //  yellow-600
  destructive: "#dc2626", // red-600
  info: "#0284c7", //     sky-600
  muted: "#64748b", //    slate-500
};

/**
 * KPI 카드 하단 미니 스파크라인 (높이 ~32px, area 차트).
 * 7일 추세를 한 줄로 보여줘 회계 팀장이 "늘어나는 중인지/줄어드는 중인지" 즉시 파악.
 */
export function KpiSparkline({ data, tone }: Props) {
  const color = TONE_HEX[tone];
  const series = data.map((value, idx) => ({ idx, value }));
  const gradId = `kpi-spark-grad-${tone}`;

  return (
    <div className="h-8 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={series} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.3} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={1.5}
            fill={`url(#${gradId})`}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
