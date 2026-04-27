import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { formatDate, formatKrw, formatKrwExact } from "@/lib/format";
import { PURCHASE_TYPE_LABEL, type Purchase } from "@/types";

type Props = {
  purchase: Purchase;
};

const TYPE_DESC: Record<Purchase["purchaseType"], string> = {
  BUSINESS: "세금계산서 매입 (10% 전액 공제)",
  INDIVIDUAL_CASH: "의제매입세액공제 (10/110)",
  AUCTION: "경매 — 발행 정책 확인",
  EXEMPT_SIMPLE: "면세·간이 (의제공제)",
};

/**
 * 매입 정보 카드 (좌측 사이드).
 */
export function PurchaseInfoCard({ purchase }: Props) {
  return (
    <Card>
      <CardHeader className="space-y-0 border-b px-5 py-3">
        <h2 className="text-sm font-semibold text-slate-900">매입 정보</h2>
      </CardHeader>
      <CardContent className="space-y-3 px-5 py-4 text-sm">
        <Row label="매입처" value={purchase.vendorName} />
        {purchase.vendorPhone && (
          <Row label="연락처" value={purchase.vendorPhone} />
        )}
        <Row
          label="매입가"
          value={formatKrwExact(purchase.price)}
          numeric
          emphasized
        />
        <Row label="매입일" value={formatDate(purchase.purchaseDate)} />
        <Row
          label="매입유형"
          value={
            <span>
              {PURCHASE_TYPE_LABEL[purchase.purchaseType]}
              <span className="block text-[11px] text-slate-500">
                {TYPE_DESC[purchase.purchaseType]}
              </span>
            </span>
          }
        />
        {purchase.deemedDeduction > 0 && (
          <Row
            label="의제공제액"
            value={formatKrw(purchase.deemedDeduction)}
            numeric
          />
        )}
      </CardContent>
    </Card>
  );
}

function Row({
  label,
  value,
  numeric,
  emphasized,
}: {
  label: string;
  value: React.ReactNode;
  numeric?: boolean;
  emphasized?: boolean;
}) {
  return (
    <div className="flex items-start gap-2">
      <dt className="w-20 shrink-0 text-xs text-slate-500">{label}</dt>
      <dd
        className={
          (emphasized ? "font-semibold text-slate-950 " : "text-slate-900 ") +
          (numeric ? "tabular-nums " : "") +
          "flex-1 text-right text-sm"
        }
      >
        {value}
      </dd>
    </div>
  );
}
