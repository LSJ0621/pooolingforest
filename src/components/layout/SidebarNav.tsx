"use client";

import { usePathname } from "next/navigation";
import { LayoutDashboard, Package2, Plus, Ship } from "lucide-react";
import { SidebarNavItem } from "./SidebarNavItem";

/**
 * 사이드바 메인 네비게이션 — 4개 항목.
 *
 * - 대시보드 / 매집 등록 / 검증 완료 재고 / 컨테이너
 * - 차량 상세는 별도 진입점 없이 다른 페이지에서 클릭으로 들어감 (헤더 검색·VIN 클릭).
 */
const NAV_ITEMS = [
  { href: "/", icon: LayoutDashboard, label: "대시보드" },
  { href: "/vehicles/new", icon: Plus, label: "매집 등록" },
  { href: "/stock-pool", icon: Package2, label: "검증 완료 재고" },
  { href: "/containers", icon: Ship, label: "컨테이너" },
] as const;

export function SidebarNav() {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-1 p-3" aria-label="주요 메뉴">
      {NAV_ITEMS.map((item) => {
        // 루트는 정확 일치, 그 외는 prefix 매칭 (예: /containers/ctn-001)
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
        return <SidebarNavItem key={item.href} {...item} isActive={isActive} />;
      })}
    </nav>
  );
}
