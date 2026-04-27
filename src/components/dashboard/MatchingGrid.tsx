import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { mockVehicles } from "@/lib/mock";
import { MatchingGridSearch } from "./MatchingGridSearch";

const ROW_LIMIT = 12;

/**
 * 매입-매출 매칭 그리드 위젯 (메인 대시보드 하단).
 * 외부감사 표본 응답용 — 최근 처리 차량 12대 노출.
 *
 * docs/design/01-main-dashboard.md §④ 참고.
 */
export function MatchingGrid() {
  // updatedAt 기준 최신 → 차단·주의 우선 노출
  const list = [...mockVehicles]
    .sort((a, b) => {
      const order = { BLOCKED: 0, WARNING: 1, VERIFIED: 2 } as const;
      const lv = order[a.checklistResult] - order[b.checklistResult];
      if (lv !== 0) return lv;
      return b.updatedAt.localeCompare(a.updatedAt);
    })
    .slice(0, ROW_LIMIT);

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 border-b px-4 py-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            매입-매출 매칭 그리드
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            최근 처리 {list.length}대 — 외부감사 표본 응답에 즉시 활용
          </p>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <MatchingGridSearch vehicles={list} />
      </CardContent>
    </Card>
  );
}
