import { AlarmQueue } from "@/components/alarm/AlarmQueue";
import { ApprovalQueue } from "@/components/dashboard/ApprovalQueue";
import { MyWorkCard } from "@/components/dashboard/MyWorkCard";
import { SalesUrgentRequests } from "@/components/dashboard/SalesUrgentRequests";
import { TodayFlowCard } from "@/components/dashboard/TodayFlowCard";
import { DashboardKpis } from "@/components/kpi/DashboardKpis";
import {
  mockMyWork,
  mockSalesUrgentRequests,
  mockTodayFlow,
  sortSalesRequests,
} from "@/lib/mock";

/**
 * 메인 대시보드 — 회계 통제실.
 *
 * docs/design/01-main-dashboard.md 참고. 6개 영역:
 *  ① KPI 4종 (검증/주의/차단/부가세) + 7일 스파크라인
 *  ② 오늘의 흐름 (그룹드 막대 — 어제 vs 오늘)
 *  ③ 내 작업 현황 (도넛 + 미처리/답없음 미니 stat)
 *  ④ 알람 큐 (좌)
 *  ⑤ 선적 릴리즈 승인 큐 (우, 메인 인터랙션)
 *  ⑥ 영업팀 긴급 처리 요청
 */
export default function HomePage() {
  const salesRequests = sortSalesRequests(mockSalesUrgentRequests);

  // 헤더 우측 표시용 — 오늘 날짜 (KST)
  const todayLabel = new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "Asia/Seoul",
  })
    .format(new Date())
    .replace(/\. /g, ".")
    .replace(/\.$/, "");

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

        {/* ① KPI 4종 (스파크라인 포함) */}
        <DashboardKpis />

        {/* ② 오늘의 흐름 + ③ 내 작업 현황 — 시각화 영역 */}
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
          <div className="xl:col-span-7">
            <TodayFlowCard metrics={mockTodayFlow} todayLabel={todayLabel} />
          </div>
          <div className="xl:col-span-5">
            <MyWorkCard metrics={mockMyWork} />
          </div>
        </div>

        {/* ④ 알람 큐 + ⑤ 승인 큐 — 핵심 작업 영역 */}
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
          <div className="xl:col-span-4">
            <AlarmQueue />
          </div>
          <div className="xl:col-span-8">
            <ApprovalQueue />
          </div>
        </div>

        {/* ⑥ 영업팀 긴급 처리 요청 */}
        <SalesUrgentRequests requests={salesRequests} />
      </div>
    </div>
  );
}
