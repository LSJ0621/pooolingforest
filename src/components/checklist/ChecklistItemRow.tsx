"use client";

import { useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { TrafficIcon } from "@/components/common/TrafficIcon";
import { cn } from "@/lib/utils";
import type {
  OptionalChecklistItem,
  RequiredChecklistItem,
} from "@/types";

type Props = {
  item: RequiredChecklistItem | OptionalChecklistItem;
  /** 주의 항목인 경우 → 회계가 [확인 처리] 가능 */
  onConfirm?: () => void;
};

const STATUS_BORDER: Record<string, string> = {
  PASS: "border-l-transparent",
  WARN: "border-l-yellow-400",
  BLOCK: "border-l-red-500",
  PENDING: "border-l-sky-400",
  NA: "border-l-transparent",
};

/**
 * 체크리스트 항목 한 줄.
 * 클릭 시 Popover로 detail + (주의/차단인 경우) 액션 노출.
 */
export function ChecklistItemRow({ item, onConfirm }: Props) {
  const [open, setOpen] = useState(false);
  const isInteractive =
    item.status === "WARN" || item.status === "BLOCK" || item.status === "PENDING";

  const content = (
    <div
      className={cn(
        "flex items-center gap-2.5 border-l-4 px-3 py-2 text-sm transition-colors",
        STATUS_BORDER[item.status],
        isInteractive
          ? "cursor-pointer hover:bg-slate-50"
          : "cursor-default",
      )}
    >
      <TrafficIcon status={item.status} size={14} className="shrink-0" />
      <span
        className={cn(
          "min-w-0 flex-1 truncate",
          item.status === "BLOCK" && "font-medium text-red-900",
          item.status === "WARN" && "text-yellow-900",
          (item.status === "PASS" || item.status === "NA") &&
            "text-slate-700",
        )}
      >
        {item.name}
      </span>
      {item.detail && (
        <span
          className={cn(
            "max-w-[60%] truncate text-right text-xs",
            item.status === "BLOCK"
              ? "text-red-700"
              : item.status === "WARN"
                ? "text-yellow-700"
                : "text-slate-500",
          )}
        >
          {item.detail}
        </span>
      )}
    </div>
  );

  if (!isInteractive) {
    return content;
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger className="block w-full text-left">
        {content}
      </PopoverTrigger>
      <PopoverContent side="left" align="start" className="w-72 text-sm">
        <p className="mb-1 font-semibold text-slate-950">{item.name}</p>
        {item.detail && (
          <p className="text-xs leading-relaxed text-slate-700">
            {item.detail}
          </p>
        )}
        {item.status === "WARN" && onConfirm && (
          <Button
            size="sm"
            variant="outline"
            className="mt-3 w-full"
            onClick={() => {
              onConfirm();
              setOpen(false);
            }}
          >
            확인 처리
          </Button>
        )}
      </PopoverContent>
    </Popover>
  );
}
