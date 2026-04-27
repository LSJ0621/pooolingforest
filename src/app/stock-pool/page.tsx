import { StockPoolClient } from "@/components/stockpool/StockPoolClient";
import { mockVehicles } from "@/lib/mock";

/**
 * 검증 완료 재고 풀 페이지.
 * docs/design/03-stock-pool.md 참고.
 *
 * VERIFIED 차량만 노출 — 영업 총괄이 컨테이너 후보로 즉시 편성 가능.
 */
export default function StockPoolPage() {
  const verified = mockVehicles.filter(
    (v) => v.checklistResult === "VERIFIED",
  );

  return (
    <div className="px-8 py-6">
      <div className="mx-auto max-w-7xl space-y-5">
        <header>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">
            검증 완료 재고 풀
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            컨테이너 후보로 즉시 편성 가능한 차량입니다. 실제 적입은 회계 릴리즈
            승인이 필요합니다.
          </p>
        </header>

        <StockPoolClient vehicles={verified} />
      </div>
    </div>
  );
}
