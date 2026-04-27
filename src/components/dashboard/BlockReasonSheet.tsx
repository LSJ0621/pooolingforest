"use client";

import Link from "next/link";
import { ArrowRight, MessageSquare, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { formatVin } from "@/lib/format";
import type { RequiredChecklistId, Vehicle } from "@/types";

type Props = {
  vehicle: Vehicle | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

/** 체크리스트 항목 ID별 다음 액션 가이드 (정적 매핑) */
const NEXT_ACTION: Record<RequiredChecklistId, string[]> = {
  VIN_FORMAT: ["VIN 17자리 재확인 (I·O·Q 금지)", "체크디지트 9번째 자리 확인"],
  OWNERSHIP_TRANSFER: ["차량등록사업소에서 이전등록 처리", "처리 완료 후 시스템 갱신"],
  EXPORT_CANCELED: ["수출말소등록 신청", "발급된 증명서 첨부"],
  NO_LIEN: ["압류 해제 신청", "자동차365에서 재조회"],
  PURCHASE_DOCS_5: ["부족한 증빙 영업 담당자에 보완 요청", "매도인에게 추가 서류 요청"],
  EXPORT_MRN: ["관세사에게 수출신고 요청", "수출신고필증 번호 입력"],
  VIN_MATCHING: ["매입↔매출 VIN 매칭 키 확인", "매입증빙·수출신고필증 모두 등록"],
  THEFT_CHECK: ["관할 경찰서에 차적조회 의뢰", "결과 첨부 후 시스템 갱신"],
};

const ITEM_LABEL: Record<RequiredChecklistId, string> = {
  VIN_FORMAT: "VIN 형식 검증",
  OWNERSHIP_TRANSFER: "소유권 이전 완료",
  EXPORT_CANCELED: "자동차 수출말소 완료",
  NO_LIEN: "압류·저당 없음",
  PURCHASE_DOCS_5: "핵심 매입증빙 5종 완료",
  EXPORT_MRN: "수출신고필증 번호 입력",
  VIN_MATCHING: "매입-매출 VIN 매칭 완료",
  THEFT_CHECK: "도난 의심 건 수동 조회",
};

/**
 * 차단 사유 사이드 시트.
 * 차단된 차량의 BLOCK 항목 + 다음 액션 가이드 제공.
 */
export function BlockReasonSheet({ vehicle, open, onOpenChange }: Props) {
  if (!vehicle) return null;

  const blockItems = vehicle.checklist.required.filter(
    (it) => it.status === "BLOCK" || it.status === "PENDING",
  );

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2 text-slate-950">
            <XCircle size={18} className="text-red-600" aria-hidden />
            차단 사유
          </SheetTitle>
          <SheetDescription>
            필수 체크리스트 통과 전까지 릴리즈 승인이 불가합니다.
          </SheetDescription>
          <div className="mt-2 space-y-0.5 text-sm">
            <p className="font-mono text-xs text-slate-600">
              {formatVin(vehicle.vin)}
            </p>
            <p className="font-medium text-slate-900">{vehicle.model}</p>
          </div>
        </SheetHeader>

        <Separator className="my-4" />

        <div className="space-y-4 px-4">
          <section>
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">
              실패한 필수 항목 ({blockItems.length})
            </p>
            <ul className="space-y-3">
              {blockItems.map((item) => (
                <li
                  key={item.id}
                  className={cn(
                    "rounded-md border-l-4 border-l-red-500 bg-red-50 p-3",
                  )}
                >
                  <p className="text-sm font-semibold text-red-900">
                    {ITEM_LABEL[item.id]}
                  </p>
                  {item.detail && (
                    <p className="mt-0.5 text-xs text-red-700">{item.detail}</p>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">
              다음 액션
            </p>
            <ul className="space-y-2">
              {blockItems.flatMap((item) =>
                NEXT_ACTION[item.id].map((step, idx) => (
                  <li
                    key={`${item.id}-${idx}`}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                    <span>{step}</span>
                  </li>
                )),
              )}
            </ul>
          </section>
        </div>

        <SheetFooter className="flex flex-col gap-2 sm:flex-col">
          <Button variant="outline" className="w-full">
            <MessageSquare size={14} aria-hidden />
            영업에 보완 요청
          </Button>
          <Link
            href={`/vehicles/${vehicle.vin}`}
            className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-md text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
          >
            차량 상세로 이동
            <ArrowRight size={14} aria-hidden />
          </Link>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
