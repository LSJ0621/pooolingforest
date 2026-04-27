import { AlarmQueue } from "@/components/alarm/AlarmQueue";
import { ContainerRiskSummary } from "@/components/container/ContainerRiskSummary";
import { ApprovalQueue } from "@/components/dashboard/ApprovalQueue";
import { MatchingGrid } from "@/components/dashboard/MatchingGrid";
import { DashboardKpis } from "@/components/kpi/DashboardKpis";

/**
 * 메인 대시보드 — 회계 통제실.
 *
 * docs/design/01-main-dashboard.md 참고. 5개 영역:
 *  ① KPI 4종 (검증/주의/차단/부가세)
 *  ② 알람 큐 (좌)
 *  ③ 선적 릴리즈 승인 큐 (우, 메인 인터랙션)
 *  ④ 매입-매출 매칭 그리드
 *  ⑤ 컨테이너 리스크 요약
 */
export default function HomePage() {
  return (
    <div className="px-8 py-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <header>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">
            메인 대시보드
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            회계 통제실 — 13개 체크리스트 채점 결과를 보고 선적 릴리즈 승인을
            결정합니다.
          </p>
        </header>

        {/* ① KPI 4종 */}
        <DashboardKpis />

        {/* ② 알람 큐 + ③ 승인 큐 */}
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
          <div className="xl:col-span-4">
            <AlarmQueue />
          </div>
          <div className="xl:col-span-8">
            <ApprovalQueue />
          </div>
        </div>

        {/* ④ 매칭 그리드 */}
        <MatchingGrid />

        {/* ⑤ 컨테이너 리스크 요약 */}
        <ContainerRiskSummary />
      </div>
    </div>
  );
}
