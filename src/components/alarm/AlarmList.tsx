import type { Alarm } from "@/types";
import { AlarmEmptyState } from "./AlarmEmptyState";
import { AlarmItem } from "./AlarmItem";

type Props = {
  alarms: Alarm[];
  /** 행 클릭 시 알림 상세 다이얼로그 열기 */
  onSelect?: (alarm: Alarm) => void;
};

/**
 * 정렬된 알람을 줄지어 표시.
 * 헤더 벨 / 알림 페이지 모두에서 재사용.
 */
export function AlarmList({ alarms, onSelect }: Props) {
  if (alarms.length === 0) return <AlarmEmptyState />;
  return (
    <div className="flex flex-col">
      {alarms.map((a) => (
        <AlarmItem key={a.id} alarm={a} onSelect={onSelect} />
      ))}
    </div>
  );
}
