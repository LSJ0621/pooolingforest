import Link from "next/link";
import { Anchor } from "lucide-react";
import { mockAlarms, sortAlarms, alarmCounts } from "@/lib/mock";
import { HeaderSearch } from "./HeaderSearch";
import { HeaderNotificationBell } from "./HeaderNotificationBell";
import { HeaderUserMenu } from "./HeaderUserMenu";

/**
 * 상단 헤더 (Server). 알람 데이터는 여기서 import 후 props로 전달.
 * docs/design/01-main-dashboard.md §6 참고.
 */
export function TopHeader() {
  const alarms = sortAlarms(mockAlarms);
  const counts = alarmCounts(mockAlarms);

  return (
    <header className="flex h-14 items-center justify-between gap-4 border-b border-slate-200 bg-white px-6">
      <div className="flex min-w-0 items-center gap-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2"
          aria-label="대시보드로 이동"
        >
          <Anchor size={20} className="text-sky-700" aria-hidden />
          <span className="font-semibold tracking-tight text-slate-950">
            K-Auto Global
          </span>
          <span className="hidden text-xs font-normal text-slate-500 lg:inline">
            수출 ERP
          </span>
        </Link>
        <HeaderSearch />
      </div>
      <div className="flex shrink-0 items-center gap-1">
        <HeaderNotificationBell alarms={alarms} urgentCount={counts.urgent} />
        <HeaderUserMenu />
      </div>
    </header>
  );
}
