import { FileText, Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/format";
import type { AttachedDocument, Vehicle } from "@/types";

const PURCHASE_DOC_LABEL: Record<string, string> = {
  CONTRACT: "매매계약서",
  VEHICLE_REGISTRATION: "자동차등록증",
  ID_CARD: "매도인 신분증",
  TRANSFER_RECEIPT: "이체영수증",
  OWNERSHIP_TRANSFER: "이전등록",
};

const ADDITIONAL_DOC_LABEL: Record<string, string> = {
  THEFT_AFFIDAVIT: "도난 미해당 확약서",
  BUSINESS_LICENSE: "사업자등록증",
  TAX_INVOICE: "세금계산서",
  AUCTION_INVOICE: "경매 낙찰서",
  TAX_EXEMPT_RECEIPT: "영수증",
  POLICE_THEFT_REPORT: "경찰서 차적조회 결과",
};

type Props = {
  vehicle: Vehicle;
};

/**
 * 차량 상세 하단 탭 — 첨부서류.
 */
export function AttachmentsTab({ vehicle }: Props) {
  return (
    <div className="space-y-6">
      <DocSection
        title="매입 증빙 (5종 필수)"
        labelMap={PURCHASE_DOC_LABEL}
        docs={vehicle.purchaseDocs}
        required={[
          "CONTRACT",
          "VEHICLE_REGISTRATION",
          "ID_CARD",
          "TRANSFER_RECEIPT",
          "OWNERSHIP_TRANSFER",
        ]}
      />
      {vehicle.additionalDocs.length > 0 && (
        <DocSection
          title="추가 증빙"
          labelMap={ADDITIONAL_DOC_LABEL}
          docs={vehicle.additionalDocs}
        />
      )}
      <PhotoSection vehicle={vehicle} />
    </div>
  );
}

function DocSection({
  title,
  docs,
  labelMap,
  required,
}: {
  title: string;
  docs: AttachedDocument[];
  labelMap: Record<string, string>;
  required?: string[];
}) {
  const have = new Set(docs.map((d) => d.type));
  const missing = required?.filter((t) => !have.has(t as never)) ?? [];

  return (
    <section>
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
        {required && (
          <span className="text-xs tabular-nums text-slate-500">
            {docs.length}/{required.length}
          </span>
        )}
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {docs.map((d) => {
          const isImage =
            d.url.endsWith(".jpg") || d.url.endsWith(".png") || d.url.endsWith(".jpeg");
          const Icon = isImage ? ImageIcon : FileText;
          return (
            <div
              key={d.type}
              className="rounded-md border bg-slate-50 px-3 py-2.5"
            >
              <Icon size={16} className="text-slate-500" aria-hidden />
              <p className="mt-1 truncate text-xs font-medium text-slate-900">
                {labelMap[d.type] ?? d.type}
              </p>
              <p className="text-[10px] text-slate-500">
                {formatDate(d.uploadedAt.split("T")[0])}
              </p>
              {d.sizeBytes && (
                <p className="text-[10px] text-slate-500 tabular-nums">
                  {Math.round(d.sizeBytes / 1024).toLocaleString("ko-KR")}KB
                </p>
              )}
            </div>
          );
        })}
        {missing.map((m) => (
          <div
            key={m}
            className={cn(
              "rounded-md border border-dashed border-red-300 bg-red-50/40 px-3 py-2.5 text-center",
            )}
          >
            <FileText size={16} className="mx-auto text-red-400" aria-hidden />
            <p className="mt-1 text-xs font-medium text-red-700">
              {labelMap[m] ?? m}
            </p>
            <p className="text-[10px] text-red-600">미첨부</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function PhotoSection({ vehicle }: { vehicle: Vehicle }) {
  const SLOT_LABEL = {
    FRONT: "전면",
    REAR: "후면",
    LEFT: "좌측",
    RIGHT: "우측",
    DASHBOARD: "계기판",
    VIN_PLATE: "VIN 각인",
  } as const;
  const haveSlots = new Set(vehicle.vehiclePhotos.map((p) => p.slot));
  const allSlots: (keyof typeof SLOT_LABEL)[] = [
    "FRONT",
    "REAR",
    "LEFT",
    "RIGHT",
    "DASHBOARD",
    "VIN_PLATE",
  ];

  return (
    <section>
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-900">차량 사진</h3>
        <span className="text-xs tabular-nums text-slate-500">
          {vehicle.vehiclePhotos.length}/6
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2 lg:grid-cols-6">
        {allSlots.map((s) => {
          const has = haveSlots.has(s);
          return (
            <div
              key={s}
              className={cn(
                "flex aspect-[4/3] flex-col items-center justify-center rounded-md border text-center",
                has
                  ? "border-slate-200 bg-slate-50"
                  : "border-dashed border-red-300 bg-red-50/40",
              )}
            >
              <ImageIcon
                size={20}
                className={has ? "text-slate-400" : "text-red-400"}
                aria-hidden
              />
              <p
                className={cn(
                  "mt-1 text-xs font-medium",
                  has ? "text-slate-700" : "text-red-700",
                )}
              >
                {SLOT_LABEL[s]}
              </p>
              {!has && (
                <p className="text-[10px] text-red-600">미첨부</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
