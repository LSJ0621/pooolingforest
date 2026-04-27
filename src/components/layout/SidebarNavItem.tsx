import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  icon: LucideIcon;
  label: string;
  isActive?: boolean;
};

/**
 * 사이드바 단일 항목.
 * 활성 상태: 좌측 4px 색상 보더 + sky-50 배경 + sky-700 텍스트.
 */
export function SidebarNavItem({ href, icon: Icon, label, isActive }: Props) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 rounded-md py-2 pl-3 pr-3 text-sm font-medium transition-colors duration-100",
        "border-l-4",
        isActive
          ? "border-l-sky-600 bg-sky-50 text-sky-700"
          : "border-l-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900",
      )}
    >
      <Icon size={18} aria-hidden />
      <span>{label}</span>
    </Link>
  );
}
