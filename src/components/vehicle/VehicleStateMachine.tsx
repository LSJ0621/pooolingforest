"use client";

import { Fragment } from "react";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { VehicleStatus } from "@/types";

const ORDER: VehicleStatus[] = [
  "DRAFT",
  "COLLECTING",
  "VERIFYING",
  "PENDING_RELEASE",
  "LOADED",
  "SEAL_CONFIRMED",
];

const SHORT_LABEL: Record<VehicleStatus, string> = {
  DRAFT: "매집",
  COLLECTING: "증빙",
  VERIFYING: "검증",
  PENDING_RELEASE: "릴리즈",
  LOADED: "적입",
  SEAL_CONFIRMED: "봉인",
};

type Props = {
  current: VehicleStatus;
  /** 현재 단계가 차단된 상태인 경우 빨간 X 표시 */
  blocked?: boolean;
};

/**
 * 차량 6단계 상태 머신 시각화.
 * - 완료 단계: 녹색 원 + 체크
 * - 현재 단계: 파란 원 + 펄스 (차단 시 빨간 원 + X)
 * - 미진입: 회색 원
 *
 * docs/design/02-vehicle-detail.md §④ 차량 헤더 — 상태 머신.
 */
export function VehicleStateMachine({ current, blocked }: Props) {
  const idx = ORDER.indexOf(current);

  return (
    <ol className="flex w-full items-start" aria-label="차량 진행 단계">
      {ORDER.map((status, i) => {
        const done = i < idx;
        const isCurrent = i === idx;
        const isBlocked = isCurrent && blocked;
        const isLast = i === ORDER.length - 1;

        return (
          <Fragment key={status}>
            <li
              className="flex flex-col items-center gap-1.5"
              aria-current={isCurrent ? "step" : undefined}
            >
              <span
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-colors",
                  done && "bg-green-600 text-white",
                  isCurrent &&
                    !blocked &&
                    "bg-sky-700 text-white ring-4 ring-sky-100 motion-safe:animate-pulse",
                  isBlocked && "bg-red-600 text-white ring-4 ring-red-100",
                  !done && !isCurrent && "bg-slate-200 text-slate-500",
                )}
              >
                {done ? (
                  <Check size={14} aria-hidden />
                ) : isBlocked ? (
                  <X size={14} aria-hidden />
                ) : (
                  i + 1
                )}
              </span>
              <span
                className={cn(
                  "text-[11px]",
                  isCurrent
                    ? "font-semibold text-slate-900"
                    : done
                      ? "text-slate-700"
                      : "text-slate-400",
                )}
              >
                {SHORT_LABEL[status]}
              </span>
            </li>

            {!isLast && (
              <li
                className="mx-1 mt-3.5 h-px flex-1 self-start"
                aria-hidden
              >
                <div
                  className={cn(
                    "h-px",
                    done ? "bg-green-600" : "bg-slate-300",
                  )}
                />
              </li>
            )}
          </Fragment>
        );
      })}
    </ol>
  );
}
