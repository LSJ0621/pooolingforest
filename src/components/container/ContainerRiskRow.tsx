import Link from "next/link";
import { ArrowRight, AlertTriangle } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Container } from "@/types";
import { ContainerEtdBadge } from "./ContainerEtdBadge";

type Props = {
  container: Container;
};

/**
 * 컨테이너 리스크 요약 — 한 컨테이너의 진행률·차단·대체 가능을 한 줄로.
 */
export function ContainerRiskRow({ container }: Props) {
  const released = container.slots.filter(
    (s) => s.status === "RELEASED",
  ).length;
  const blocked = container.slots.filter(
    (s) => s.status === "BLOCKED",
  ).length;
  const filled = container.slots.filter((s) => s.status !== "EMPTY").length;
  const pct = Math.round((released / container.capacity) * 100);
  const replacementsCount = container.recommendedReplacements.length;

  return (
    <Link
      href={`/containers/${container.id}`}
      className={cn(
        "group flex items-center gap-4 rounded-md border-l-4 px-3 py-3 transition-colors duration-100",
        blocked > 0
          ? "border-l-yellow-400 hover:bg-yellow-50/40"
          : pct === 100
            ? "border-l-green-500 hover:bg-green-50/40"
            : "border-l-sky-400 hover:bg-sky-50/40",
      )}
    >
      <div className="w-32 shrink-0">
        <p className="font-mono text-xs text-slate-700">
          {container.containerNo}
        </p>
        <p className="mt-0.5 text-[11px] text-slate-500">
          {container.destinationLabel}
        </p>
      </div>

      <div className="w-20 shrink-0">
        <ContainerEtdBadge etd={container.etd} />
      </div>

      <div className="flex-1">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-600">
            편성 <span className="font-semibold text-slate-900">{filled}</span>
            <span className="text-slate-400">/{container.capacity}</span>
            <span className="mx-2 text-slate-300">·</span>
            릴리즈{" "}
            <span className="font-semibold text-slate-900">{released}</span>
            <span className="text-slate-400">/{container.capacity}</span>
          </span>
          <span className="font-semibold tabular-nums text-slate-700">
            {pct}%
          </span>
        </div>
        <Progress value={pct} className="mt-1 h-1.5" />
      </div>

      <div className="flex w-44 shrink-0 items-center justify-end gap-1.5">
        {blocked > 0 ? (
          <Badge
            variant="outline"
            className="gap-1 border-yellow-200 bg-yellow-50 px-1.5 text-[11px] text-yellow-800"
          >
            <AlertTriangle size={11} aria-hidden />
            <span>
              차단 {blocked} · 대체 {replacementsCount}
            </span>
          </Badge>
        ) : pct === 100 ? (
          <Badge
            variant="outline"
            className="border-green-200 bg-green-50 px-1.5 text-[11px] text-green-800"
          >
            출항 준비 완료
          </Badge>
        ) : (
          <Badge
            variant="outline"
            className="border-slate-200 bg-slate-50 px-1.5 text-[11px] text-slate-600"
          >
            진행 중
          </Badge>
        )}
        <ArrowRight
          size={14}
          className="text-slate-400 transition-transform group-hover:translate-x-0.5"
          aria-hidden
        />
      </div>
    </Link>
  );
}
