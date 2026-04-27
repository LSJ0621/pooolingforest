import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { mockKpiTrend, mockVehicles } from "@/lib/mock";
import { calculateTotalVatLoss } from "@/lib/vat-loss";
import { KpiCard } from "./KpiCard";
import { KpiSparkline } from "./KpiSparkline";
import { VatLossKpiCard } from "./VatLossKpiCard";

/**
 * 대시보드 상단 KPI 4종.
 * docs/design/01-main-dashboard.md §④
 *
 * 분류 카운트는 mockVehicles에서 직접 집계 (Server Component).
 * Δ(어제 대비)는 디자인 명세 §④ 정적 값 사용.
 */
export function DashboardKpis() {
  const verified = mockVehicles.filter(
    (v) => v.checklistResult === "VERIFIED",
  ).length;
  const warning = mockVehicles.filter(
    (v) => v.checklistResult === "WARNING",
  ).length;
  const blocked = mockVehicles.filter(
    (v) => v.checklistResult === "BLOCKED",
  ).length;

  const { total: vatLoss, count: vatLossCount } =
    calculateTotalVatLoss(mockVehicles);

  return (
    <section
      aria-label="대시보드 KPI"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      <KpiCard
        tone="success"
        icon={CheckCircle2}
        label="검증 완료"
        value={verified}
        suffix="대"
        delta={5}
        href="/stock-pool"
        bottomSlot={<KpiSparkline data={mockKpiTrend.verified} tone="success" />}
      />
      <KpiCard
        tone="warning"
        icon={AlertTriangle}
        label="주의 필요"
        value={warning}
        suffix="대"
        delta={-2}
        bottomSlot={<KpiSparkline data={mockKpiTrend.warning} tone="warning" />}
      />
      <KpiCard
        tone="destructive"
        icon={XCircle}
        label="차단"
        value={blocked}
        suffix="대"
        delta={1}
        invertDeltaColor
        bottomSlot={
          <KpiSparkline data={mockKpiTrend.blocked} tone="destructive" />
        }
      />
      <VatLossKpiCard
        totalKrw={vatLoss}
        lossCount={vatLossCount}
        trendData={mockKpiTrend.vatLoss}
      />
    </section>
  );
}
