import { ApprovalQueue } from "@/components/dashboard/ApprovalQueue";
import { BlockTrendCard } from "@/components/dashboard/BlockTrendCard";
import { MyWorkCard } from "@/components/dashboard/MyWorkCard";
import { SalesUrgentRequests } from "@/components/dashboard/SalesUrgentRequests";
import { DashboardKpis } from "@/components/kpi/DashboardKpis";
import {
  mockBlockTrend,
  mockMyWork,
  mockSalesUrgentRequests,
  sortSalesRequests,
} from "@/lib/mock";

/**
 * 메인 대시보드 — 회계 통제실.
 *
 * docs/design/01-main-dashboard.md 참고. 5개 영역:
 *  ① KPI 4종 (검증/주의/차단/부가세) + 7일 스파크라인
 *  ② 차단 발생 추이 (꺾은선 — 14일 일별 차단 건수)
 *  ③ 내 작업 현황 (막대 — 승인/차단해소/미처리)
 *  ④ 회계 승인 대기 큐 (가로 전체, 메인 인터랙션)
 *  ⑤ 영업팀 긴급 처리 요청
 *
 * 알림은 헤더 벨 + 사이드바 "알림" 메뉴(/notifications)에서 통합 관리한다.
 */
export default function HomePage() {
  const salesRequests = sortSalesRequests(mockSalesUrgentRequests);

  return (
    <div className="px-8 py-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <header>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">
            메인 대시보드
          </h1>
        </header>

        {/* ① KPI 4종 (스파크라인 포함) */}
        <DashboardKpis />

        {/* ② 차단 추이 + ③ 내 작업 현황 — 시각화 영역 */}
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
          <div className="xl:col-span-7">
            <BlockTrendCard data={mockBlockTrend} />
          </div>
          <div className="xl:col-span-5">
            <MyWorkCard metrics={mockMyWork} />
          </div>
        </div>

        {/* ④ 회계 승인 대기 큐 — 메인 작업 영역 (가로 전체) */}
        <ApprovalQueue />

        {/* ⑤ 영업팀 긴급 처리 요청 */}
        <SalesUrgentRequests requests={salesRequests} />
      </div>
    </div>
  );
}
