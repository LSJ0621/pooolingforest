/**
 * 차량 → 5종 Bucket 도출 헬퍼.
 *
 * (status × checklistResult) 조합으로 단일 분류를 결정한다.
 * 차량 관리 페이지의 필터·뱃지·정렬 기준이 되는 단일 출처.
 *
 * - DRAFT / COLLECTING 단계 차량은 본 ERP 화면에는 거의 노출되지 않지만
 *   안전하게 "blocked" 분류로 폴백하여 회계가 누락 없이 검토하도록 함.
 */

import {
  AlertTriangle,
  CheckCircle2,
  PackageCheck,
  ShipWheel,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import type { StatusTone } from "./status";
import type { Vehicle, VehicleBucket } from "@/types";

/** 차량 한 대를 5종 bucket 중 하나로 분류 */
export function getVehicleBucket(vehicle: Vehicle): VehicleBucket {
  // 선적 완료 — 봉인 확인까지 끝남
  if (vehicle.status === "SEAL_CONFIRMED") return "sold";

  // 적입 완료 — 컨테이너 적재 단계 (회계 승인 통과 후)
  if (vehicle.status === "LOADED") return "approved";

  // 승인 대기 단계는 체크리스트 결과로 분기
  if (vehicle.checklistResult === "BLOCKED") return "blocked";
  if (vehicle.checklistResult === "WARNING") return "warning";
  return "verified";
}

/** Bucket 톤 매핑 (Tailwind 토큰) — 디자인 시스템 신호등 색상 */
export const BUCKET_TONE: Record<VehicleBucket, StatusTone> = {
  sold: "muted",
  approved: "info",
  verified: "success",
  warning: "warning",
  blocked: "destructive",
};

/** Bucket 아이콘 매핑 — 라벨/뱃지에서 색 + 아이콘으로 의미 전달 */
export const BUCKET_ICON: Record<VehicleBucket, LucideIcon> = {
  sold: ShipWheel,
  approved: PackageCheck,
  verified: CheckCircle2,
  warning: AlertTriangle,
  blocked: XCircle,
};
