import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { BUCKET_ICON, BUCKET_TONE } from "@/lib/vehicle-bucket";
import { toneBorder, toneText } from "@/lib/status";
import { VEHICLE_BUCKET_LABEL, type VehicleBucket } from "@/types";

type Props = {
  bucket: VehicleBucket;
  /** 라벨 직접 지정 (옵션) — 기본: VEHICLE_BUCKET_LABEL[bucket] */
  label?: string;
  className?: string;
};

/**
 * 차량 5종 bucket 뱃지 — 차량 관리 페이지의 상태 컬럼·필터 칩에서 사용.
 * 색상 + 아이콘 + 라벨 동반 (색맹 사용자 인식 가능).
 */
export function VehicleStatusBucketBadge({ bucket, label, className }: Props) {
  const tone = BUCKET_TONE[bucket];
  const Icon = BUCKET_ICON[bucket];
  return (
    <Badge
      variant="outline"
      className={cn(
        "inline-flex items-center gap-1 px-1.5 py-0.5 text-[11px] font-medium",
        toneBorder[tone],
        toneText[tone],
        className,
      )}
    >
      <Icon size={11} aria-hidden />
      <span>{label ?? VEHICLE_BUCKET_LABEL[bucket]}</span>
    </Badge>
  );
}
