import type { Alarm } from "@/types";
import { AlarmEmptyState } from "./AlarmEmptyState";
import { AlarmItem } from "./AlarmItem";

type Props = {
  alarms: Alarm[];
};

/**
 * 정렬된 알람을 줄지어 표시.
 * 최대 높이 480px, 초과 시 세로 스크롤.
 */
export function AlarmList({ alarms }: Props) {
  if (alarms.length === 0) return <AlarmEmptyState />;
  return (
    <div className="max-h-[480px] overflow-y-auto">
      {alarms.map((a) => (
        <AlarmItem key={a.id} alarm={a} />
      ))}
    </div>
  );
}
