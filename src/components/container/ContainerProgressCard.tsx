"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { getContainerProgress } from "@/lib/container-utils";
import type { Container } from "@/types";
import { ContainerEtdBadge } from "./ContainerEtdBadge";

type Props = {
  container: Container;
};

/**
 * 좌측 사이드바의 컨테이너 한 장.
 * 진행률 + ETD + 차단 표시. 활성 시 sky 보더.
 */
export function ContainerProgressCard({ container }: Props) {
  const pathname = usePathname();
  const isActive = pathname === `/containers/${container.id}`;
  const { filled, released, blocked, releasedPct } =
    getContainerProgress(container);

  const progressTone =
    releasedPct === 100
      ? "[&>div]:bg-green-500"
      : releasedPct >= 80
        ? "[&>div]:bg-yellow-500"
        : "[&>div]:bg-sky-500";

  return (
    <Link
      href={`/containers/${container.id}`}
      className={cn(
        "block rounded-md border border-l-4 bg-white p-3 transition-colors duration-100",
        isActive
          ? "border-sky-700 bg-sky-50"
          : blocked > 0
            ? "border-l-yellow-400 hover:bg-slate-50"
            : releasedPct === 100
              ? "border-l-green-500 hover:bg-slate-50"
              : "border-l-slate-200 hover:bg-slate-50",
      )}
    >
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <p className="font-mono text-xs font-semibold text-slate-900">
          {container.containerNo}
        </p>
        <ContainerEtdBadge etd={container.etd} />
      </div>

      <p className="mb-2 truncate text-[11px] text-slate-600">
        {container.destinationLabel}
      </p>

      <Progress
        value={releasedPct}
        className={cn("mb-1.5 h-1.5", progressTone)}
      />

      <div className="flex items-center justify-between text-[11px]">
        <span className="text-slate-600 tabular-nums">
          편성{" "}
          <span className="font-semibold text-slate-900">{filled}</span>
          <span className="text-slate-400">/{container.capacity}</span> ·
          릴리즈{" "}
          <span className="font-semibold text-slate-900">{released}</span>
        </span>
        {blocked > 0 ? (
          <Badge
            variant="outline"
            className="h-4 gap-0.5 border-yellow-200 bg-yellow-50 px-1 text-[10px] text-yellow-800"
          >
            <AlertTriangle size={9} aria-hidden />
            {blocked}
          </Badge>
        ) : releasedPct === 100 ? (
          <Badge
            variant="outline"
            className="h-4 gap-0.5 border-green-200 bg-green-50 px-1 text-[10px] text-green-800"
          >
            <CheckCircle2 size={9} aria-hidden />
            완료
          </Badge>
        ) : null}
      </div>
    </Link>
  );
}
