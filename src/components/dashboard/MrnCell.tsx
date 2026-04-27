import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  has: boolean;
  mrn?: string;
};

/**
 * 수출신고필증 번호(MRN) 셀.
 */
export function MrnCell({ has, mrn }: Props) {
  if (has && mrn) {
    return (
      <div className="flex items-center gap-1.5 text-xs">
        <Check size={12} className="text-green-600" aria-hidden />
        <span className="font-mono text-slate-700">{mrn}</span>
      </div>
    );
  }
  return (
    <div
      className={cn("flex items-center gap-1.5 text-xs", "text-red-700")}
    >
      <X size={12} aria-hidden />
      <span>미입력</span>
    </div>
  );
}
