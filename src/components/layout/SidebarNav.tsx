"use client";

import { usePathname } from "next/navigation";
import { Bell, Car, ClipboardCheck, LayoutDashboard } from "lucide-react";
import { alarmCounts, mockAlarms } from "@/lib/mock";
import { SidebarNavItem } from "./SidebarNavItem";

/**
 * 사이드바 메인 네비게이션 — 회계 전용 4개 항목.
 *
 * - 대시보드 / 차량 관리 / 알림 / 매칭 검사
 * - 영업·물류 도구는 본 회계 대시보드 범위 밖이라 제거됨.
 * - 알림 메뉴에는 미해결 긴급 알림 수가 빨간 뱃지로 표시된다.
 */
const NAV_ITEMS = [
  { href: "/", icon: LayoutDashboard, label: "대시보드" },
  { href: "/vehicles", icon: Car, label: "차량 관리" },
  { href: "/notifications", icon: Bell, label: "알림" },
  { href: "/audit", icon: ClipboardCheck, label: "매칭 검사" },
] as const;

export function SidebarNav() {
  const pathname = usePathname();
  const urgentCount = alarmCounts(mockAlarms).urgent;

  return (
    <nav className="flex flex-col gap-1 p-3" aria-label="주요 메뉴">
      {NAV_ITEMS.map((item) => {
        // 루트는 정확 일치, 그 외는 prefix 매칭 (예: /vehicles/KMHD…)
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
        const isAlarmMenu = item.href === "/notifications";
        return (
          <SidebarNavItem
            key={item.href}
            {...item}
            isActive={isActive}
            badgeCount={isAlarmMenu ? urgentCount : undefined}
            badgeTone="destructive"
          />
        );
      })}
    </nav>
  );
}
