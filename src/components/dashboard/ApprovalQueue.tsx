import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { mockVehicles } from "@/lib/mock";
import { ApprovalQueueTable } from "./ApprovalQueueTable";

const MAX_ROWS = 10;

/**
 * 메인 대시보드의 회계 승인 대기 큐.
 *
 * 우선순위: BLOCKED → WARNING → VERIFIED 순으로 정렬해 회계가
 * 차단 사유부터 처리하도록 유도. 검증 통과(VERIFIED) 차량을 승인하면
 * "판매 가능" 상태로 전환되어 영업이 컨테이너 편성을 진행한다.
 *
 * docs/design/01-main-dashboard.md §⑤ 참고.
 */
export function ApprovalQueue() {
  const candidates = mockVehicles
    .filter((v) => v.status === "PENDING_RELEASE" || v.status === "VERIFYING")
    .slice()
    .sort((a, b) => {
      const order = { BLOCKED: 0, WARNING: 1, VERIFIED: 2 } as const;
      return order[a.checklistResult] - order[b.checklistResult];
    })
    .slice(0, MAX_ROWS);

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 border-b px-4 py-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            회계 승인 대기
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            오늘 결정해야 할 차량 {candidates.length}대 — BLOCKED 우선 정렬
          </p>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <ApprovalQueueTable vehicles={candidates} />
      </CardContent>
    </Card>
  );
}
