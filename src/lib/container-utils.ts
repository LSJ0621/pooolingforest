/**
 * 컨테이너 유틸 함수.
 */

import { findMockVehicle } from "@/lib/mock";
import type { Container, ContainerSlot, Vehicle } from "@/types";

export type EnrichedSlot = ContainerSlot & {
  vehicle?: Vehicle;
};

/** 슬롯에 차량 객체를 결합 — UI에서 차량 메타를 함께 표시하기 위해 */
export function enrichSlots(container: Container): EnrichedSlot[] {
  return container.slots.map((s) => ({
    ...s,
    vehicle: s.vin ? findMockVehicle(s.vin) : undefined,
  }));
}

export type ContainerProgress = {
  filled: number;
  released: number;
  blocked: number;
  pending: number;
  empty: number;
  releasedPct: number;
};

export function getContainerProgress(container: Container): ContainerProgress {
  const filled = container.slots.filter((s) => s.status !== "EMPTY").length;
  const released = container.slots.filter((s) => s.status === "RELEASED").length;
  const blocked = container.slots.filter((s) => s.status === "BLOCKED").length;
  const pending = container.slots.filter((s) => s.status === "PENDING").length;
  const empty = container.slots.filter((s) => s.status === "EMPTY").length;
  const releasedPct = Math.round((released / container.capacity) * 100);
  return { filled, released, blocked, pending, empty, releasedPct };
}
