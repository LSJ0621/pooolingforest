import { cn } from "@/lib/utils";
import { alarmLevelVisual, toneBorderLeft, toneText } from "@/lib/status";
import { formatRelativeTime, formatVin } from "@/lib/format";
import type { Alarm } from "@/types";

type Props = {
  alarm: Alarm;
  /** 클릭 시 알림 상세 다이얼로그 열기 */
  onSelect?: (alarm: Alarm) => void;
};

/**
 * 알람 큐 아이템 한 줄.
 * 좌측 4px 색상 바 + 아이콘 + 제목 + VIN(있을 때) + 상대시간.
 *
 * 클릭 → 알림 상세 다이얼로그 (헤더 벨·알림 페이지 공통).
 * 차량 상세로의 라우팅은 다이얼로그 안 [차량 상세로 →] 버튼이 담당한다.
 */
export function AlarmItem({ alarm, onSelect }: Props) {
  const visual = alarmLevelVisual[alarm.level];
  const Icon = visual.icon;

  return (
    <button
      type="button"
      onClick={() => onSelect?.(alarm)}
      className={cn(
        "group flex w-full items-start gap-2.5 border-b border-slate-100 border-l-4 px-3 py-2.5 text-left transition-colors duration-100 last:border-b-0",
        toneBorderLeft[visual.tone],
        "hover:bg-slate-50 focus-visible:bg-slate-50 focus-visible:outline-none",
      )}
    >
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
    </button>
  );
}
