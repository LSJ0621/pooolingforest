import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CURRENT_USER } from "@/lib/current-user";
import { mockVehicles } from "@/lib/mock";
import { ApprovalQueueTable } from "./ApprovalQueueTable";

const MAX_ROWS = 10;

/**
 * 메인 대시보드의 회계 승인 대기 큐.
 *
 * 현 사용자(`CURRENT_USER.name`)에게 분배된 금일 회계 확인 목록.
 * 회계팀 내부에서 차량별 담당자(`vehicle.accountantInCharge`)가 분배되어 있다고 가정하고,
 * 본인 담당 차량 중 승인 대기 단계 (PENDING_RELEASE / VERIFYING)만 추린다.
 *
 * 우선순위: BLOCKED → WARNING → VERIFIED 순으로 정렬해 차단 사유부터 처리하도록 유도.
 */
export function ApprovalQueue() {
  const candidates = mockVehicles
    .filter(
      (v) =>
        (v.status === "PENDING_RELEASE" || v.status === "VERIFYING") &&
        v.accountantInCharge === CURRENT_USER.name,
    )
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
            {CURRENT_USER.name} {CURRENT_USER.role}님께 할당된 금일 처리 차량{" "}
            <span className="tabular-nums">{candidates.length}대</span> — 차단·주의
            우선 정렬
          </p>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <ApprovalQueueTable vehicles={candidates} />
      </CardContent>
    </Card>
  );
}
