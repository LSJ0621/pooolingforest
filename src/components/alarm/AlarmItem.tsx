import Link from "next/link";
import { cn } from "@/lib/utils";
import { alarmLevelVisual, toneBorderLeft, toneText } from "@/lib/status";
import { formatRelativeTime, formatVin } from "@/lib/format";
import type { Alarm } from "@/types";

type Props = {
  alarm: Alarm;
};

/**
 * 알람 큐 아이템 한 줄.
 * 좌측 4px 색상 바 + 아이콘 + 제목 + VIN(있을 때) + 상대시간.
 *
 * targetVin 이 있으면 차량 상세로 이동, 없으면 안내성 (시간 알람 등).
 */
export function AlarmItem({ alarm }: Props) {
  const visual = alarmLevelVisual[alarm.level];
  const Icon = visual.icon;
  const href = alarm.targetVin ? `/vehicles/${alarm.targetVin}` : "/";

  return (
    <Link
      href={href}
      className={cn(
        "group block border-b border-slate-100 border-l-4 px-3 py-2.5 transition-colors duration-100 last:border-b-0",
        toneBorderLeft[visual.tone],
        "hover:bg-slate-50",
      )}
    >
      <div className="flex items-start gap-2.5">
        <Icon
          size={14}
          className={cn(toneText[visual.tone], "mt-0.5 shrink-0")}
          aria-hidden
        />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium leading-snug text-slate-900">
            {alarm.title}
          </p>
          <div className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-500">
            {alarm.targetVin && (
              <span className="font-mono tracking-tight">
                {formatVin(alarm.targetVin, true)}
              </span>
            )}
            {alarm.targetVin && <span aria-hidden>·</span>}
            <span>{formatRelativeTime(alarm.triggeredAt)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
