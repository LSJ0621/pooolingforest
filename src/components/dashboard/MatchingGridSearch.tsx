"use client";

import { Search } from "lucide-react";
import { useDeferredValue, useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useRouter } from "next/navigation";
import { ChecklistResultBadge } from "@/components/common/ChecklistResultBadge";
import { MatchingBadge } from "@/components/vehicle/MatchingBadge";
import { cn } from "@/lib/utils";
import { formatVin } from "@/lib/format";
import { PURCHASE_TYPE_LABEL, type Vehicle } from "@/types";
import { MrnCell } from "./MrnCell";
import { PurchaseDocsCell } from "./PurchaseDocsCell";

type Props = {
  vehicles: Vehicle[];
};

/**
 * 매입-매출 매칭 그리드의 검색·테이블 (Client).
 * VIN 일부 입력 시 즉시 필터.
 */
export function MatchingGridSearch({ vehicles }: Props) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const router = useRouter();

  const filtered = deferredQuery.trim()
    ? vehicles.filter((v) =>
        v.vin.toLowerCase().includes(deferredQuery.trim().toLowerCase()),
      )
    : vehicles;

  return (
    <>
      <div className="relative w-full max-w-xs">
        <Search
          size={14}
          className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"
          aria-hidden
        />
        <Input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="VIN 검색"
          aria-label="VIN으로 매칭 그리드 검색"
          className="h-8 pl-8 text-sm"
        />
      </div>

      <div className="mt-3 overflow-hidden rounded-md border border-slate-200">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50 hover:bg-slate-50">
              <TableHead className="w-[180px]">VIN</TableHead>
              <TableHead className="w-44">매입증빙</TableHead>
              <TableHead className="w-48">수출신고필증 번호</TableHead>
              <TableHead className="w-24">매칭</TableHead>
              <TableHead>차량</TableHead>
              <TableHead className="w-28 text-right">상태</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="py-8 text-center text-sm text-slate-500"
                >
                  검색 결과가 없습니다.
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((v) => (
                <TableRow
                  key={v.vin}
                  className={cn("cursor-pointer hover:bg-slate-50")}
                  onClick={() => router.push(`/vehicles/${v.vin}`)}
                >
                  <TableCell className="font-mono text-xs text-slate-700">
                    {formatVin(v.vin, true)}
                  </TableCell>
                  <TableCell>
                    <PurchaseDocsCell
                      count={v.matching.purchaseDocsCount}
                      type={v.purchase.purchaseType}
                    />
                  </TableCell>
                  <TableCell>
                    <MrnCell
                      has={v.matching.hasExportDeclaration}
                      mrn={v.sales?.exportDeclarationNo}
                    />
                  </TableCell>
                  <TableCell>
                    <MatchingBadge status={v.matching.status} />
                  </TableCell>
                  <TableCell className="text-sm text-slate-900">
                    <span className="block">{v.model}</span>
                    <span className="text-xs text-slate-500">
                      {v.year} ·{" "}
                      {PURCHASE_TYPE_LABEL[v.purchase.purchaseType]}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <ChecklistResultBadge result={v.checklistResult} size="sm" />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </>
  );
}
