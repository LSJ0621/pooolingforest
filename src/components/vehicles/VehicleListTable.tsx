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
import { formatDate, formatKrw, formatVin } from "@/lib/format";
import { getVehicleBucket } from "@/lib/vehicle-bucket";
import { PURCHASE_TYPE_LABEL, type Vehicle } from "@/types";
import { VehicleStatusBucketBadge } from "./VehicleStatusBucketBadge";

type Props = {
  vehicles: Vehicle[];
};

/**
 * 차량 관리 테이블.
 * 행 클릭 → 차량 상세. 회계 승인·승인 취소 액션은 차량 상세 헤더에서 처리한다.
 */
export function VehicleListTable({ vehicles }: Props) {
  const router = useRouter();

  return (
    <div className="overflow-hidden rounded-md border border-slate-200">
      <Table>
        <TableHeader>
          <TableRow className="bg-slate-50 hover:bg-slate-50">
            <TableHead className="w-[180px]">VIN</TableHead>
            <TableHead>차종</TableHead>
            <TableHead className="w-28 text-right">매입가</TableHead>
            <TableHead className="w-28 text-right">매출가</TableHead>
            <TableHead className="w-24">매입유형</TableHead>
            <TableHead className="w-32">상태</TableHead>
            <TableHead className="w-24">등록일</TableHead>
            <TableHead className="w-24">담당자</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {vehicles.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={8}
                className="h-24 text-center text-sm text-slate-500"
              >
                해당 조건에 맞는 차량이 없습니다.
              </TableCell>
            </TableRow>
          ) : (
            vehicles.map((v) => {
              const bucket = getVehicleBucket(v);
              return (
                <TableRow
                  key={v.vin}
                  className="cursor-pointer transition-colors hover:bg-slate-50"
                  onClick={() => router.push(`/vehicles/${v.vin}`)}
                >
                  <TableCell className="font-mono text-xs text-slate-700">
                    {formatVin(v.vin, true)}
                  </TableCell>
                  <TableCell className="text-sm text-slate-900">
                    {v.model}{" "}
                    <span className="text-xs text-slate-500">{v.year}</span>
                  </TableCell>
                  <TableCell className="text-right text-sm tabular-nums text-slate-700">
                    {formatKrw(v.purchase.price)}
                  </TableCell>
                  <TableCell className="text-right text-sm tabular-nums text-slate-700">
                    {v.sales ? formatKrw(v.sales.priceKrw) : "—"}
                  </TableCell>
                  <TableCell className="text-sm text-slate-700">
                    {PURCHASE_TYPE_LABEL[v.purchase.purchaseType]}
                  </TableCell>
                  <TableCell>
                    <VehicleStatusBucketBadge bucket={bucket} />
                  </TableCell>
                  <TableCell className="text-xs tabular-nums text-slate-600">
                    {formatDate(v.createdAt)}
                  </TableCell>
                  <TableCell className="text-sm text-slate-700">
                    {v.accountantInCharge}
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
}
