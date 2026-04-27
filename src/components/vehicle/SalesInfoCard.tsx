import { CheckCircle2, Hash, MinusCircle } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { formatDate, formatKrw, formatUsd } from "@/lib/format";
import { SALES_TYPE_LABEL, type Sales } from "@/types";

type Props = {
  sales?: Sales;
};

/**
 * 매출 정보 카드 (좌측 사이드).
 * 매출 미등록 차량(매집 단계 등)은 안내 메시지.
 */
export function SalesInfoCard({ sales }: Props) {
  if (!sales) {
    return (
      <Card>
        <CardHeader className="space-y-0 border-b px-5 py-3">
          <h2 className="text-sm font-semibold text-slate-900">매출 정보</h2>
        </CardHeader>
        <CardContent className="px-5 py-6 text-center text-xs text-slate-500">
          <MinusCircle size={20} className="mx-auto mb-1 text-slate-300" aria-hidden />
          매출 등록 전입니다.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="space-y-0 border-b px-5 py-3">
        <h2 className="text-sm font-semibold text-slate-900">매출 정보</h2>
      </CardHeader>
      <CardContent className="space-y-3 px-5 py-4 text-sm">
        <Row
          label="바이어"
          value={`${sales.buyerCode} (${sales.buyerCountry})`}
        />
        {sales.buyerPort && <Row label="도착항" value={sales.buyerPort} />}
        <Row
          label="매출가"
          value={
            <span className="space-x-2">
              <span className="font-semibold text-slate-950">
                {formatKrw(sales.priceKrw)}
              </span>
              <span className="text-xs text-slate-500">
                ({formatUsd(sales.priceForeign)})
              </span>
            </span>
          }
          numeric
        />
        <Row
          label="환율"
          value={`1 ${sales.foreignCurrency} = ${sales.fxRate.toLocaleString("ko-KR")}원`}
          numeric
        />
        <Row
          label="매출유형"
          value={
            <span className="inline-flex items-center gap-1">
              {SALES_TYPE_LABEL[sales.salesType]}
              {sales.zeroRateApplied && (
                <CheckCircle2
                  size={12}
                  className="text-green-600"
                  aria-label="영세율 적용"
                />
              )}
            </span>
          }
        />
        {sales.exportDeclarationNo && (
          <Row
            label="수출신고"
            value={
              <span className="inline-flex items-center gap-1">
                <Hash size={11} className="text-slate-400" aria-hidden />
                <span className="font-mono text-xs">{sales.exportDeclarationNo}</span>
              </span>
            }
          />
        )}
        {sales.exportDeclarationDate && (
          <Row label="신고일" value={formatDate(sales.exportDeclarationDate)} />
        )}
      </CardContent>
    </Card>
  );
}

function Row({
  label,
  value,
  numeric,
}: {
  label: string;
  value: React.ReactNode;
  numeric?: boolean;
}) {
  return (
    <div className="flex items-start gap-2">
      <dt className="w-20 shrink-0 text-xs text-slate-500">{label}</dt>
      <dd
        className={
          (numeric ? "tabular-nums " : "") +
          "flex-1 text-right text-sm text-slate-900"
        }
      >
        {value}
      </dd>
    </div>
  );
}
