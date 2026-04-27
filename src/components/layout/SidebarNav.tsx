"use client";

import { usePathname } from "next/navigation";
import { Car, ClipboardCheck, LayoutDashboard } from "lucide-react";
import { SidebarNavItem } from "./SidebarNavItem";

/**
 * 사이드바 메인 네비게이션 — 회계 전용 3개 항목.
 *
 * - 대시보드 / 차량 관리 / 매칭 검사
 * - 영업·물류 도구(매집 등록·컨테이너·재고 풀)는 본 회계 대시보드 범위 밖이라 제거됨.
 *   회계 팀장은 이 3개 화면 + 차량 상세(클릭으로 진입)만 본다.
 */
const NAV_ITEMS = [
  { href: "/", icon: LayoutDashboard, label: "대시보드" },
  { href: "/vehicles", icon: Car, label: "차량 관리" },
  { href: "/audit", icon: ClipboardCheck, label: "매칭 검사" },
] as const;

export function SidebarNav() {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-1 p-3" aria-label="주요 메뉴">
      {NAV_ITEMS.map((item) => {
        // 루트는 정확 일치, 그 외는 prefix 매칭 (예: /vehicles/KMHD…)
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
        return <SidebarNavItem key={item.href} {...item} isActive={isActive} />;
      })}
    </nav>
  );
}
