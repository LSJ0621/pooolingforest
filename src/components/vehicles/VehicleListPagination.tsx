"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  page: number; // 1-based
  pageCount: number;
  totalCount: number;
  pageSize: number;
  onPageChange: (page: number) => void;
};

/**
 * 차량 관리 페이지 네비게이션.
 * - 이전/다음 + 숫자 페이지 (현재 페이지 ±2 윈도우)
 * - 우측에 "X-Y / 전체 N" 표시
 */
export function VehicleListPagination({
  page,
  pageCount,
  totalCount,
  pageSize,
  onPageChange,
}: Props) {
  if (pageCount <= 1) return null;

  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalCount);

  const pages = buildPageWindow(page, pageCount);

  return (
    <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
      <p className="text-xs tabular-nums text-slate-500">
        {start.toLocaleString()}-{end.toLocaleString()} / 전체{" "}
        {totalCount.toLocaleString()}건
      </p>
      <nav aria-label="페이지 이동" className="flex items-center gap-1">
        <PageButton
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          aria-label="이전 페이지"
        >
          <ChevronLeft size={14} aria-hidden />
        </PageButton>
        {pages.map((p, idx) =>
          p === "…" ? (
            <span key={`ellipsis-${idx}`} className="px-2 text-xs text-slate-400">
              …
            </span>
          ) : (
            <PageButton
              key={p}
              onClick={() => onPageChange(p)}
              active={p === page}
            >
              {p}
            </PageButton>
          ),
        )}
        <PageButton
          onClick={() => onPageChange(page + 1)}
          disabled={page >= pageCount}
          aria-label="다음 페이지"
        >
          <ChevronRight size={14} aria-hidden />
        </PageButton>
      </nav>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 헬퍼
// ─────────────────────────────────────────────────────────

/** 현재 페이지 ±2 윈도우 + 양 끝 ··· */
function buildPageWindow(current: number, total: number): (number | "…")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const result: (number | "…")[] = [1];
  const left = Math.max(2, current - 2);
  const right = Math.min(total - 1, current + 2);
  if (left > 2) result.push("…");
  for (let i = left; i <= right; i++) result.push(i);
  if (right < total - 1) result.push("…");
  result.push(total);
  return result;
}

function PageButton({
  onClick,
  disabled,
  active,
  children,
  ...rest
}: {
  onClick: () => void;
  disabled?: boolean;
  active?: boolean;
  children: React.ReactNode;
} & React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "inline-flex h-7 min-w-7 items-center justify-center rounded-md border px-2 text-xs font-medium tabular-nums transition-colors",
        active
          ? "border-sky-600 bg-sky-50 text-sky-700"
          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
        "disabled:cursor-not-allowed disabled:opacity-40",
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
