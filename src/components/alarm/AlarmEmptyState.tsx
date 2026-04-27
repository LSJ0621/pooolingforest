import { BellOff } from "lucide-react";

/**
 * 알람 큐 빈 상태.
 */
export function AlarmEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-2 px-3 py-12 text-center">
      <BellOff size={28} className="text-slate-300" aria-hidden />
      <p className="text-sm font-medium text-slate-700">활성 알람이 없습니다</p>
      <p className="text-xs text-slate-500">모든 차량이 정상 흐름입니다.</p>
    </div>
  );
}
