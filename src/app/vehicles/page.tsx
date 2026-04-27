import { Suspense } from "react";
import { VehicleListClient } from "@/components/vehicles/VehicleListClient";
import { mockVehicles } from "@/lib/mock";

/**
 * 차량 관리 페이지 — 회계 전용 사이드바의 두 번째 메뉴.
 *
 * 등록된 모든 차량(30대)을 5종 bucket(판매 완료/판매 가능/검증 완료/주의/차단)으로
 * 필터링·검색·페이지네이션 + 검증 완료 행은 회계 팀장이 개별 승인.
 *
 * docs/design/06-vehicle-management.md 참고.
 */
export default function VehiclesPage() {
  return (
    <div className="px-8 py-6">
      <div className="mx-auto max-w-7xl space-y-5">
        <header>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">
            차량 관리
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            등록된 모든 차량을 한 화면에서 조회·승인합니다. 검증 완료 차량은
            행에서 직접 회계 승인하세요.
          </p>
        </header>

        <Suspense fallback={<div className="text-sm text-slate-500">불러오는 중...</div>}>
          <VehicleListClient vehicles={mockVehicles} />
        </Suspense>
      </div>
    </div>
  );
}
