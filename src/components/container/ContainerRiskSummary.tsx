import Link from "next/link";
import { Ship, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { mockContainers, sortContainersByEtd } from "@/lib/mock";
import { ContainerRiskRow } from "./ContainerRiskRow";

const TOP_N = 5;

/**
 * 메인 대시보드의 컨테이너 리스크 요약 위젯.
 * 출항 임박순 상위 5개 — 진행률·차단·대체 가능을 한 줄에 요약.
 *
 * docs/design/01-main-dashboard.md §⑤ 참고.
 */
export function ContainerRiskSummary() {
  const list = sortContainersByEtd(mockContainers).slice(0, TOP_N);

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 border-b px-4 py-3">
        <div className="flex items-center gap-2">
          <Ship size={16} className="text-slate-700" aria-hidden />
          <h2 className="text-sm font-semibold text-slate-900">
            컨테이너 리스크 요약
          </h2>
          <span className="text-xs text-slate-500">출항 임박순 {list.length}개</span>
        </div>
        <Link
          href="/containers"
          className="inline-flex items-center gap-0.5 text-xs font-medium text-sky-700 hover:text-sky-800"
        >
          컨테이너 관리로
          <ArrowRight size={12} aria-hidden />
        </Link>
      </CardHeader>
      <CardContent className="space-y-1.5 p-3">
        {list.map((c) => (
          <ContainerRiskRow key={c.id} container={c} />
        ))}
      </CardContent>
    </Card>
  );
}
