"use client";

import { Activity, FileText, GitMerge } from "lucide-react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import type { Vehicle } from "@/types";
import { AttachmentsTab } from "./AttachmentsTab";
import { AuditTrailTab } from "./AuditTrailTab";
import { MatchingTab } from "./MatchingTab";

type Props = {
  vehicle: Vehicle;
};

/**
 * 차량 상세 하단 탭 — 첨부서류 / 매입-매출 매칭 / 활동 내역.
 */
export function VehicleDetailTabs({ vehicle }: Props) {
  const totalDocs =
    vehicle.purchaseDocs.length + vehicle.additionalDocs.length;

  return (
    <Card>
      <CardContent className="p-5">
        <Tabs defaultValue="attachments">
          <TabsList>
            <TabsTrigger value="attachments" className="gap-1.5">
              <FileText size={14} aria-hidden />
              첨부서류
              <span className="ml-1 rounded-full bg-slate-100 px-1.5 text-[10px] font-medium tabular-nums text-slate-600">
                {totalDocs}
              </span>
            </TabsTrigger>
            <TabsTrigger value="matching" className="gap-1.5">
              <GitMerge size={14} aria-hidden />
              매입-매출 매칭
            </TabsTrigger>
            <TabsTrigger value="audit" className="gap-1.5">
              <Activity size={14} aria-hidden />
              활동 내역
              <span className="ml-1 rounded-full bg-slate-100 px-1.5 text-[10px] font-medium tabular-nums text-slate-600">
                {vehicle.auditTrail.length}
              </span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="attachments" className="pt-5">
            <AttachmentsTab vehicle={vehicle} />
          </TabsContent>
          <TabsContent value="matching" className="pt-5">
            <MatchingTab vehicle={vehicle} />
          </TabsContent>
          <TabsContent value="audit" className="pt-5">
            <AuditTrailTab entries={vehicle.auditTrail} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
