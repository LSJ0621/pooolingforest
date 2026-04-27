"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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
import { cn } from "@/lib/utils";
import { formatVin } from "@/lib/format";
import { PURCHASE_TYPE_LABEL, type Vehicle } from "@/types";
import { ApprovalActionButton } from "./ApprovalActionButton";
import { BlockReasonSheet } from "./BlockReasonSheet";
import { ReleaseConfirmDialog } from "./ReleaseConfirmDialog";

type Props = {
  vehicles: Vehicle[];
};

/**
 * 승인 큐 테이블 (Client).
 * 다중 선택 + 단일/일괄 승인 + 차단 사유 시트.
 *
 * - VERIFIED 차량만 체크박스 활성화 (일괄 승인 대상)
 * - 행 클릭 시 차량 상세 (체크박스/액션 영역 제외)
 */
export function ApprovalQueueTable({ vehicles }: Props) {
  const router = useRouter();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [singleApprove, setSingleApprove] = useState<Vehicle | null>(null);
  const [bulkOpen, setBulkOpen] = useState(false);
  const [blockSheet, setBlockSheet] = useState<Vehicle | null>(null);

  const verifiedVins = vehicles
    .filter((v) => v.checklistResult === "VERIFIED")
    .map((v) => v.vin);

  const allVerifiedSelected =
    verifiedVins.length > 0 &&
    verifiedVins.every((vin) => selected.has(vin));

  const toggleAll = () => {
    setSelected((prev) =>
      allVerifiedSelected
        ? new Set([...prev].filter((v) => !verifiedVins.includes(v)))
        : new Set([...prev, ...verifiedVins]),
    );
  };

  const toggleOne = (vin: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(vin)) next.delete(vin);
      else next.add(vin);
      return next;
    });
  };

  const selectedVehicles = vehicles.filter((v) => selected.has(v.vin));

  return (
    <>
      <div className="overflow-hidden rounded-md border border-slate-200">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50 hover:bg-slate-50">
              <TableHead className="w-10">
                <Checkbox
                  checked={allVerifiedSelected}
                  onCheckedChange={toggleAll}
                  aria-label="검증 완료 차량 전체 선택"
                  disabled={verifiedVins.length === 0}
                />
              </TableHead>
              <TableHead className="w-[180px]">VIN</TableHead>
              <TableHead className="w-28">상태</TableHead>
              <TableHead className="w-24">매칭</TableHead>
              <TableHead className="w-28">매입유형</TableHead>
              <TableHead>차종</TableHead>
              <TableHead className="w-36 text-right">액션</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {vehicles.map((v) => {
              const checkable = v.checklistResult === "VERIFIED";
              const isChecked = selected.has(v.vin);
              return (
                <TableRow
                  key={v.vin}
                  className={cn(
                    "transition-colors hover:bg-slate-50",
                    isChecked && "bg-sky-50/50",
                  )}
                >
                  <TableCell className="py-3">
                    <Checkbox
                      checked={isChecked}
                      onCheckedChange={() => toggleOne(v.vin)}
                      disabled={!checkable}
                      aria-label={`${v.vin} 선택`}
                    />
                  </TableCell>
                  <TableCell
                    className="cursor-pointer font-mono text-xs text-slate-700"
                    onClick={() => router.push(`/vehicles/${v.vin}`)}
                  >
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
                  <TableCell className="text-right">
                    <ApprovalActionButton
                      result={v.checklistResult}
                      onApprove={() => setSingleApprove(v)}
                      onShowBlockReason={() => setBlockSheet(v)}
                      onOpenDetail={() => router.push(`/vehicles/${v.vin}`)}
                    />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {/* 일괄 승인 바 — 선택 시 노출 */}
      {selected.size > 0 && (
        <div className="sticky bottom-4 mt-4 flex items-center justify-between rounded-lg border border-sky-200 bg-sky-50 px-4 py-2.5 shadow-sm">
          <p className="text-sm text-sky-900">
            <span className="font-semibold">{selected.size}대</span> 선택됨
          </p>
          <Button
            size="sm"
            onClick={() => setBulkOpen(true)}
            className="bg-sky-700 text-white hover:bg-sky-800"
          >
            <CheckCircle2 size={14} aria-hidden />
            일괄 승인
          </Button>
        </div>
      )}

      <ReleaseConfirmDialog
        vehicle={singleApprove ?? undefined}
        open={!!singleApprove}
        onOpenChange={(o) => !o && setSingleApprove(null)}
      />
      <ReleaseConfirmDialog
        vehicles={selectedVehicles}
        open={bulkOpen}
        onOpenChange={setBulkOpen}
        onConfirmed={() => setSelected(new Set())}
      />
      <BlockReasonSheet
        vehicle={blockSheet}
        open={!!blockSheet}
        onOpenChange={(o) => !o && setBlockSheet(null)}
      />
    </>
  );
}
