import Link from "next/link";
import { Bell } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { alarmCounts, mockAlarms, sortAlarms } from "@/lib/mock";
import { AlarmCountChips } from "./AlarmCountChips";
import { AlarmList } from "./AlarmList";

/**
 * 메인 대시보드의 알람 큐 위젯.
 * 우선순위 정렬 + 단계별 카운트 칩 + 좌측 4px 색상 바.
 *
 * docs/design/01-main-dashboard.md §② 참고.
 */
export function AlarmQueue() {
  const alarms = sortAlarms(mockAlarms);
  const counts = alarmCounts(mockAlarms);

  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 border-b px-4 py-3">
        <div className="flex items-center gap-2">
          <Bell size={16} className="text-slate-700" aria-hidden />
          <h2 className="text-sm font-semibold text-slate-900">알람</h2>
        </div>
        <AlarmCountChips counts={counts} />
      </CardHeader>

      <CardContent className="flex flex-1 flex-col p-0">
        <AlarmList alarms={alarms} />
        <div className="border-t border-slate-100 px-3 py-2 text-right">
          <Link
            href="/"
            className="text-xs font-medium text-sky-700 hover:text-sky-800"
          >
            전체 알람 보기 →
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
