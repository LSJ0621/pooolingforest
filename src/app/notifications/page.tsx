import { NotificationListClient } from "@/components/notifications/NotificationListClient";
import { mockAlarms } from "@/lib/mock";

/**
 * 알림 페이지 — 회계 사이드바의 세 번째 메뉴.
 *
 * 모든 알림(긴급/정보) 통합 리스트 + 단계별 필터.
 * 행 클릭 → 알림 상세 다이얼로그(차량 상세 라우팅 버튼 포함).
 */
export default function NotificationsPage() {
  return (
    <div className="px-8 py-6">
      <div className="mx-auto max-w-7xl space-y-5">
        <header>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">
            알림
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            사후 차단 시나리오와 일정 공지를 한 화면에서 확인합니다. 긴급 알림은
            클릭하면 차량 상세로 바로 이동할 수 있습니다.
          </p>
        </header>

        <NotificationListClient alarms={mockAlarms} />
      </div>
    </div>
  );
}
