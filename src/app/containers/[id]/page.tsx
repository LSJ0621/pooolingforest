import { notFound } from "next/navigation";
import { Calendar, MapPin, Ship } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BlockedVehiclePanel } from "@/components/container/BlockedVehiclePanel";
import { ContainerEtdBadge } from "@/components/container/ContainerEtdBadge";
import { ContainerSlotGrid } from "@/components/container/ContainerSlotGrid";
import { ReplacementPanel } from "@/components/container/ReplacementPanel";
import { mockContainers } from "@/lib/mock";
import { formatDate } from "@/lib/format";
import { enrichSlots, getContainerProgress } from "@/lib/container-utils";

type Params = { params: Promise<{ id: string }> };

/**
 * 컨테이너 상세 페이지 (우측 메인).
 * docs/design/04-container.md §④② 참고.
 */
export default async function ContainerDetailPage({ params }: Params) {
  const { id } = await params;
  const container = mockContainers.find((c) => c.id === id);
  if (!container) notFound();

  const slots = enrichSlots(container);
  const blockedSlots = slots.filter((s) => s.status === "BLOCKED");
  const firstBlocked = blockedSlots[0];
  const { released, blocked, releasedPct } = getContainerProgress(container);

  return (
    <div className="px-8 py-6">
      <div className="mx-auto max-w-5xl space-y-5">
        {/* 헤더 */}
        <Card>
          <CardContent className="p-5">
            <div className="mb-3 flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-slate-500">컨테이너</p>
                <h1 className="font-mono text-xl font-semibold tracking-tight text-slate-950">
                  {container.containerNo}
                </h1>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={11} aria-hidden />
                    <span>
                      {container.destinationLabel} ({container.destinationPort})
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar size={11} aria-hidden />
                    출항 {formatDate(container.etd)}
                  </span>
                  <ContainerEtdBadge etd={container.etd} />
                </div>
              </div>
              <Ship size={32} className="text-slate-300" aria-hidden />
            </div>

            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="text-slate-600">
                편성{" "}
                <span className="font-semibold text-slate-900">
                  {container.slots.filter((s) => s.status !== "EMPTY").length}
                </span>
                <span className="text-slate-400">/{container.capacity}</span>
                <span className="mx-2 text-slate-300">·</span>
                릴리즈{" "}
                <span className="font-semibold text-slate-900">{released}</span>
                <span className="text-slate-400">/{container.capacity}</span>
                {blocked > 0 && (
                  <>
                    <span className="mx-2 text-slate-300">·</span>
                    <span className="font-semibold text-red-700">
                      차단 {blocked}
                    </span>
                  </>
                )}
              </span>
              <span className="font-semibold tabular-nums text-slate-700">
                {releasedPct}%
              </span>
            </div>
            <Progress value={releasedPct} className="h-1.5" />
          </CardContent>
        </Card>

        {/* 슬롯 시각화 */}
        <Card>
          <CardContent className="p-5">
            <h2 className="mb-3 text-sm font-semibold text-slate-900">
              편성 슬롯
            </h2>
            <ContainerSlotGrid slots={slots} />
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-500">
              <Legend tone="green" label="릴리즈 OK" />
              <Legend tone="sky" label="회계 승인 대기" />
              <Legend tone="red" label="차단" />
              <Legend tone="slate" label="빈 슬롯" />
            </div>
          </CardContent>
        </Card>

        {/* 차단 패널 */}
        <BlockedVehiclePanel blockedSlots={blockedSlots} />

        {/* 대체 추천 */}
        {blockedSlots.length > 0 && (
          <ReplacementPanel
            recommendations={container.recommendedReplacements}
            blockedVin={firstBlocked?.vin ?? null}
            blockReason={firstBlocked?.blockReason}
          />
        )}
      </div>
    </div>
  );
}

function Legend({
  tone,
  label,
}: {
  tone: "green" | "sky" | "red" | "slate";
  label: string;
}) {
  const cls = {
    green: "bg-green-500",
    sky: "bg-sky-500",
    red: "bg-red-500",
    slate: "bg-slate-300",
  }[tone];
  return (
    <span className="inline-flex items-center gap-1">
      <span className={`h-2 w-2 rounded-full ${cls}`} aria-hidden />
      {label}
    </span>
  );
}
