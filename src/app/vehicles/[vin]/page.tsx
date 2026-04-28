import { notFound } from "next/navigation";
import { findMockVehicle, getVinLookup } from "@/lib/mock";
import { ChecklistPanel } from "@/components/checklist/ChecklistPanel";
import { PurchaseInfoCard } from "@/components/vehicle/PurchaseInfoCard";
import { SalesInfoCard } from "@/components/vehicle/SalesInfoCard";
import { VehicleDetailHeader } from "@/components/vehicle/VehicleDetailHeader";
import { VehicleDetailTabs } from "@/components/vehicle/VehicleDetailTabs";
import { VinAutoLookupCard } from "@/components/vehicle/VinAutoLookupCard";

type Params = { params: Promise<{ vin: string }> };

/**
 * 차량 상세 페이지.
 * docs/design/02-vehicle-detail.md 참고.
 *
 * 레이아웃:
 *  ① 헤더 (VIN + 상태 머신 + CTA)
 *  ② 좌측 (4 col): VIN 자동 조회 / 매입 / 매출
 *  ③ 우측 (8 col): 13개 체크리스트 패널
 *  ④ 하단 탭: 첨부서류 / 매입-매출 매칭 / 활동 내역
 */
export default async function VehicleDetailPage({ params }: Params) {
  const { vin } = await params;
  const vehicle = findMockVehicle(vin);
  if (!vehicle) notFound();

  // 페이지 진입 시점의 압류·도난 자동 조회 결과 (mock)
  const lookup = getVinLookup(vehicle.vin);

  return (
    <div className="px-8 py-6">
      <div className="mx-auto max-w-7xl space-y-5">
        {/* ① 헤더 */}
        <VehicleDetailHeader vehicle={vehicle} />

        {/* ②③ 본문 그리드 */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <aside className="space-y-4 lg:col-span-4">
            <VinAutoLookupCard result={lookup} />
            <PurchaseInfoCard purchase={vehicle.purchase} />
            <SalesInfoCard sales={vehicle.sales} />
          </aside>

          <section className="lg:col-span-8">
            <ChecklistPanel
              checklist={vehicle.checklist}
              result={vehicle.checklistResult}
            />
          </section>
        </div>

        {/* ④ 하단 탭 */}
        <VehicleDetailTabs vehicle={vehicle} />
      </div>
    </div>
  );
}
