"use client";

import { useState } from "react";
import {
  FileText,
  Image as ImageIcon,
  Camera,
  ScrollText,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Vehicle, VehiclePhotoSlot } from "@/types";
import {
  AttachmentLightbox,
  type LightboxItem,
} from "./AttachmentLightbox";

type Props = {
  vehicle: Vehicle;
};

const PURCHASE_DOC_LABEL: Record<string, string> = {
  CONTRACT: "계약서",
  VEHICLE_REGISTRATION: "등록증",
  ID_CARD: "신분증",
  TRANSFER_RECEIPT: "이체",
  OWNERSHIP_TRANSFER: "이전등록",
};

const ADDITIONAL_DOC_LABEL: Record<string, string> = {
  THEFT_AFFIDAVIT: "도난확약서",
  BUSINESS_LICENSE: "사업자등록증",
  TAX_INVOICE: "세금계산서",
  AUCTION_INVOICE: "낙찰서",
  TAX_EXEMPT_RECEIPT: "영수증",
  POLICE_THEFT_REPORT: "경찰서 조회",
};

const PHOTO_LABEL: Record<VehiclePhotoSlot, string> = {
  FRONT: "전면",
  REAR: "후면",
  LEFT: "좌측",
  RIGHT: "우측",
  DASHBOARD: "계기판",
  VIN_PLATE: "VIN 각인",
};

/**
 * 좌측 사이드의 첨부 미니 갤러리.
 * 매입증빙·추가 증빙·차량 사진을 컴팩트한 그리드로 노출.
 * 클릭 시 AttachmentLightbox 열림 (좌·우 키 네비).
 */
export function AttachmentMiniGallery({ vehicle }: Props) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const items: LightboxItem[] = [
    ...vehicle.purchaseDocs.map((d) => ({
      id: `purchase-${d.type}`,
      url: d.url,
      label: PURCHASE_DOC_LABEL[d.type] ?? d.type,
      isImage: d.url.endsWith(".jpg") || d.url.endsWith(".png"),
      caption: "매입 증빙",
    })),
    ...vehicle.additionalDocs.map((d) => ({
      id: `add-${d.type}`,
      url: d.url,
      label: ADDITIONAL_DOC_LABEL[d.type] ?? d.type,
      isImage: d.url.endsWith(".jpg") || d.url.endsWith(".png"),
      caption: "추가 증빙",
    })),
    ...vehicle.vehiclePhotos.map((p) => ({
      id: `photo-${p.slot}`,
      url: p.url,
      label: PHOTO_LABEL[p.slot],
      isImage: true,
      caption: "차량 사진",
    })),
  ];

  const total = items.length;
  const have = items.length;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 border-b px-5 py-3">
        <h2 className="text-sm font-semibold text-slate-900">첨부서류</h2>
        <span className="text-xs tabular-nums text-slate-500">
          {have}/{total}
        </span>
      </CardHeader>
      <CardContent className="space-y-4 px-5 py-4">
        <Section
          title="매입 증빙"
          icon={FileText}
          items={items.filter((i) => i.id.startsWith("purchase-"))}
          startIndex={0}
          onOpen={setLightboxIdx}
        />
        {vehicle.additionalDocs.length > 0 && (
          <Section
            title="추가 증빙"
            icon={ScrollText}
            items={items.filter((i) => i.id.startsWith("add-"))}
            startIndex={vehicle.purchaseDocs.length}
            onOpen={setLightboxIdx}
          />
        )}
        <Section
          title="차량 사진"
          icon={Camera}
          items={items.filter((i) => i.id.startsWith("photo-"))}
          startIndex={vehicle.purchaseDocs.length + vehicle.additionalDocs.length}
          onOpen={setLightboxIdx}
        />
      </CardContent>

      <AttachmentLightbox
        items={items}
        index={lightboxIdx}
        onIndexChange={setLightboxIdx}
      />
    </Card>
  );
}

function Section({
  title,
  icon: Icon,
  items,
  startIndex,
  onOpen,
}: {
  title: string;
  icon: typeof FileText;
  items: LightboxItem[];
  startIndex: number;
  onOpen: (idx: number) => void;
}) {
  return (
    <div>
      <p className="mb-1.5 flex items-center gap-1 text-[11px] font-medium uppercase tracking-wide text-slate-500">
        <Icon size={11} aria-hidden />
        {title}
      </p>
      <div className="grid grid-cols-4 gap-1.5">
        {items.map((it, i) => (
          <button
            key={it.id}
            type="button"
            onClick={() => onOpen(startIndex + i)}
            className={cn(
              "group flex aspect-square flex-col items-center justify-center rounded-md border bg-slate-50 px-1 py-1.5 text-center transition-all",
              "hover:scale-[1.03] hover:border-slate-300 hover:shadow-sm",
            )}
            aria-label={`${it.label} 미리보기`}
          >
            {it.isImage ? (
              <ImageIcon size={16} className="text-slate-400" aria-hidden />
            ) : (
              <FileText size={16} className="text-slate-400" aria-hidden />
            )}
            <span className="mt-0.5 truncate text-[10px] font-medium text-slate-700">
              {it.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
