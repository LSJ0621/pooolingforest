"use client";

import { useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, FileText, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export type LightboxItem = {
  id: string;
  url: string;
  label: string;
  /** PDF 등 이미지가 아닌 경우 false */
  isImage?: boolean;
  caption?: string;
};

type Props = {
  items: LightboxItem[];
  index: number | null;
  onIndexChange: (idx: number | null) => void;
};

/**
 * 첨부 파일 라이트박스.
 * - 좌·우 화살표 키 / ESC 닫기 (Dialog 기본 + keydown handler)
 * - 이미지(isImage)면 next/image, 아니면 PDF 아이콘 + "원본 보기" 안내
 */
export function AttachmentLightbox({ items, index, onIndexChange }: Props) {
  const open = index !== null;
  const item = open ? items[index] : null;
  const total = items.length;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") onIndexChange(((index! - 1 + total) % total));
      if (e.key === "ArrowRight") onIndexChange((index! + 1) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, total, onIndexChange]);

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onIndexChange(null)}>
      <DialogContent className="max-w-4xl gap-0 p-0">
        <DialogTitle className="sr-only">첨부 미리보기</DialogTitle>
        {item && (
          <div className="relative">
            <header className="flex items-center justify-between border-b px-5 py-3">
              <div>
                <p className="text-sm font-semibold text-slate-950">{item.label}</p>
                {item.caption && (
                  <p className="text-xs text-slate-500">{item.caption}</p>
                )}
              </div>
              <span className="text-xs tabular-nums text-slate-500">
                {(index ?? 0) + 1}/{total}
              </span>
            </header>

            <div className="relative flex h-[60vh] items-center justify-center bg-slate-50 px-12">
              {item.isImage !== false ? (
                <div className="relative h-full w-full">
                  <Image
                    src={item.url}
                    alt={item.label}
                    fill
                    sizes="(max-width: 1024px) 100vw, 800px"
                    className="object-contain"
                    onError={(e) => {
                      // mock URL 미지원 시 placeholder
                      (e.currentTarget as HTMLImageElement).style.display =
                        "none";
                    }}
                  />
                </div>
              ) : (
                <div className="text-center text-slate-500">
                  <FileText size={64} className="mx-auto text-slate-300" aria-hidden />
                  <p className="mt-2 text-sm">PDF 파일</p>
                  <p className="mt-0.5 text-xs">{item.url}</p>
                </div>
              )}

              <NavButton
                direction="prev"
                onClick={() => onIndexChange(((index ?? 0) - 1 + total) % total)}
              />
              <NavButton
                direction="next"
                onClick={() => onIndexChange(((index ?? 0) + 1) % total)}
              />
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function NavButton({
  direction,
  onClick,
}: {
  direction: "prev" | "next";
  onClick: () => void;
}) {
  const Icon = direction === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "이전" : "다음"}
      className={cn(
        "absolute top-1/2 z-10 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-sm",
        "transition-all hover:bg-white hover:scale-105",
        direction === "prev" ? "left-2" : "right-2",
      )}
    >
      <Icon size={20} aria-hidden />
      <X size={0} className="hidden" aria-hidden />
    </button>
  );
}
