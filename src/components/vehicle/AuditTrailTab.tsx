import { formatRelativeTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { AuditTrailEntry } from "@/types";

type Props = {
  entries: AuditTrailEntry[];
};

/**
 * 활동 내역 탭 — VIN 단위 타임라인.
 */
export function AuditTrailTab({ entries }: Props) {
  if (entries.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-slate-500">
        활동 기록이 없습니다.
      </p>
    );
  }

  // 최신 → 과거 순
  const sorted = [...entries].sort((a, b) => b.at.localeCompare(a.at));

  return (
    <ol className="relative space-y-4 border-l border-slate-200 pl-5">
      {sorted.map((e, i) => {
        const isSystem = e.actor === "system";
        return (
          <li key={i} className="relative">
            <span
              className={cn(
                "absolute -left-[27px] top-1 flex h-3 w-3 items-center justify-center rounded-full",
                isSystem ? "bg-slate-300" : "bg-sky-500",
              )}
              aria-hidden
            />
            <div className="text-sm">
              <p className="font-medium text-slate-900">{e.action}</p>
              <p className="mt-0.5 text-xs text-slate-500">
                <span className={cn(isSystem ? "text-slate-500" : "text-sky-700")}>
                  {isSystem ? "시스템" : e.actor}
                </span>
                <span className="mx-1.5 text-slate-300">·</span>
                <span title={e.at}>{formatRelativeTime(e.at)}</span>
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
