"use client";

import { useRouter } from "next/navigation";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ChecklistResultBadge } from "@/components/common/ChecklistResultBadge";
import { MatchingBadge } from "@/components/vehicle/MatchingBadge";
import { formatVin } from "@/lib/format";
import { PURCHASE_TYPE_LABEL, type Vehicle } from "@/types";

type Props = {
  vehicles: Vehicle[];
};

/**
 * 회계 승인 대기 큐 테이블 (Client).
 * 행 클릭 → 차량 상세. 승인·차단 사유·보완 요청 등 액션은 차량 상세 헤더에서 처리.
 *
 * BLOCKED → WARNING → VERIFIED 순으로 정렬해 회계가 차단부터 처리하도록 유도.
 */
export function ApprovalQueueTable({ vehicles }: Props) {
  const router = useRouter();

  return (
    <div className="overflow-hidden rounded-md border border-slate-200">
      <Table>
        <TableHeader>
          <TableRow className="bg-slate-50 hover:bg-slate-50">
            <TableHead className="w-[180px]">VIN</TableHead>
            <TableHead className="w-28">상태</TableHead>
            <TableHead className="w-24">매칭</TableHead>
            <TableHead className="w-28">매입유형</TableHead>
            <TableHead>차종</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {vehicles.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={5}
                className="h-20 text-center text-sm text-slate-500"
              >
                회계 승인 대기 차량이 없습니다.
              </TableCell>
            </TableRow>
          ) : (
            vehicles.map((v) => (
              <TableRow
                key={v.vin}
                className="cursor-pointer transition-colors hover:bg-slate-50"
                onClick={() => router.push(`/vehicles/${v.vin}`)}
              >
                <TableCell className="font-mono text-xs text-slate-700">
                  {formatVin(v.vin, true)}
                </TableCell>
                <TableCell>
                  <ChecklistResultBadge result={v.checklistResult} size="sm" />
                </TableCell>
                <TableCell>
                  <MatchingBadge status={v.matching.status} />
                </TableCell>
                <TableCell className="text-sm text-slate-700">
                  {PURCHASE_TYPE_LABEL[v.purchase.purchaseType]}
                </TableCell>
                <TableCell className="text-sm text-slate-900">
                  {v.model}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
