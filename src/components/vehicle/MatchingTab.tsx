import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MatchingBadge } from "@/components/vehicle/MatchingBadge";
import { formatDate, formatKrwExact, formatVin } from "@/lib/format";
import {
  PURCHASE_TYPE_LABEL,
  SALES_TYPE_LABEL,
  type Vehicle,
} from "@/types";

type Props = {
  vehicle: Vehicle;
};

/**
 * 매입-매출 매칭 탭.
 * VIN을 키로 매입 측 / 매출 측 / 매칭 결과를 트리 형태로 노출.
 */
export function MatchingTab({ vehicle }: Props) {
  const m = vehicle.matching;

  return (
    <div className="space-y-4">
      <header className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-900">
          매입-매출 매칭 (외부감사 응답용)
        </h3>
        <Button variant="outline" size="sm">
          PDF 내보내기
        </Button>
      </header>

      <div className="space-y-3 rounded-md border bg-slate-50/60 p-4">
        <div className="flex items-center gap-2 font-mono text-sm font-semibold text-slate-950">
          <span className="text-xs font-sans font-medium uppercase tracking-wide text-slate-500">
            VIN
          </span>
          {formatVin(vehicle.vin)}
        </div>

        <div className="space-y-3 border-l-2 border-slate-200 pl-4">
          {/* 매입 측 */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              매입 측
            </p>
            <ul className="mt-1.5 space-y-0.5 text-xs">
              <Item
                label="매입유형"
                value={PURCHASE_TYPE_LABEL[vehicle.purchase.purchaseType]}
              />
              <Item
                label="매입증빙 5종"
                value={
                  <span
                    className={
                      m.purchaseDocsCount >= 5
                        ? "text-green-700"
                        : "text-yellow-700"
                    }
                  >
                    {m.purchaseDocsCount >= 5 ? (
                      <Check size={11} className="inline" aria-hidden />
                    ) : (
                      <X size={11} className="inline" aria-hidden />
                    )}{" "}
                    {m.purchaseDocsCount}/5
                  </span>
                }
              />
              <Item
                label="매입가"
                value={formatKrwExact(vehicle.purchase.price)}
              />
              <Item
                label="매입일"
                value={formatDate(vehicle.purchase.purchaseDate)}
              />
            </ul>
          </div>

          {/* 매출 측 */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              매출 측
            </p>
            <ul className="mt-1.5 space-y-0.5 text-xs">
              {vehicle.sales ? (
                <>
                  <Item
                    label="매출유형"
                    value={SALES_TYPE_LABEL[vehicle.sales.salesType]}
                  />
                  <Item
                    label="수출신고필증"
                    value={
                      m.hasExportDeclaration && vehicle.sales.exportDeclarationNo ? (
                        <span className="text-green-700">
                          <Check size={11} className="inline" aria-hidden />{" "}
                          <span className="font-mono">
                            {vehicle.sales.exportDeclarationNo}
                          </span>
                        </span>
                      ) : (
                        <span className="text-red-700">
                          <X size={11} className="inline" aria-hidden /> 미입력
                        </span>
                      )
                    }
                  />
                  <Item
                    label="매출가"
                    value={formatKrwExact(vehicle.sales.priceKrw)}
                  />
                </>
              ) : (
                <li className="text-slate-500">매출 미등록</li>
              )}
            </ul>
          </div>

          {/* 매칭 결과 */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              매칭 결과
            </p>
            <div className="mt-1.5">
              <MatchingBadge status={m.status} size="md" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Item({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <li className="flex items-baseline gap-2">
      <span className="w-24 shrink-0 text-slate-500">{label}</span>
      <span className="text-slate-900">{value}</span>
    </li>
  );
}
