import { CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { PURCHASE_TYPE_LABEL, type PurchaseType } from "@/types";

type Props = {
  count: number;
  total?: number;
  type: PurchaseType;
};

/**
 * 매칭 그리드의 매입증빙 셀.
 * "✓ 5/5" 또는 "⚠️ 3/5" 형태로 표시.
 */
export function PurchaseDocsCell({ count, total = 5, type }: Props) {
  const complete = count >= total;
  return (
    <div className="flex items-center gap-1.5 text-xs">
      {complete ? (
        <CheckCircle2 size={12} className="text-green-600" aria-hidden />
      ) : (
        <AlertCircle size={12} className="text-yellow-600" aria-hidden />
      )}
      <span
        className={cn(
          "tabular-nums font-medium",
          complete ? "text-slate-900" : "text-yellow-800",
        )}
      >
        {count}/{total}
      </span>
      <span className="text-slate-500">·</span>
      <span className="text-slate-600">{PURCHASE_TYPE_LABEL[type]}</span>
    </div>
  );
}
