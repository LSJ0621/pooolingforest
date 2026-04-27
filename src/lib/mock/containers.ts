/**
 * Mock 컨테이너 데이터 — 8개
 *
 * 분포:
 * - 출항 임박 (D-3) 80% 준비 + 1대 차단 1개
 * - 출항 임박 (D-1) 100% 완료 1개
 * - 진행 중 (D-7~D-14) 40~80% 4개
 * - 신규 편성 (D-21+) 20~40% 2개
 */

import type { Container, ContainerSlot, RecommendedReplacement } from "@/types";
import { mockVehicles } from "./vehicles";

// ─────────────────────────────────────────────────────────
// 헬퍼
// ─────────────────────────────────────────────────────────

function vinByIndex(idx: number): string {
  return mockVehicles[idx].vin;
}

function makeSlot(slotNo: number, vin: string | undefined, status: ContainerSlot["status"], blockReason?: string): ContainerSlot {
  return { slotNo, vin, status, blockReason };
}

/** 검증 완료 재고에서 사이즈 매칭되는 후보 차량을 추천 */
function recommendForSize(size: "SMALL" | "MEDIUM" | "LARGE", excludeVins: string[]): RecommendedReplacement[] {
  const candidates = mockVehicles
    .filter((v) => v.checklistResult === "VERIFIED" && v.size === size && !excludeVins.includes(v.vin))
    .slice(0, 3);
  return candidates.map((v, i) => ({
    rank: i + 1,
    vin: v.vin,
    model: v.model,
    size: v.size,
    purchasePrice: v.purchase.price,
    verifiedAt: v.purchase.purchaseDate,
  }));
}

// ─────────────────────────────────────────────────────────
// 컨테이너 8개
// ─────────────────────────────────────────────────────────

export const mockContainers: Container[] = [
  // ① 출항 임박 D-3, 80% 준비 + 차단 1대
  {
    id: "ctn-001",
    containerNo: "KKFU1234567",
    destinationCountry: "CN",
    destinationPort: "Qingdao",
    destinationLabel: "중국 청도",
    etd: "2026-04-30",
    capacity: 5,
    slots: [
      makeSlot(1, vinByIndex(0), "RELEASED"),
      makeSlot(2, vinByIndex(1), "RELEASED"),
      makeSlot(3, vinByIndex(2), "RELEASED"),
      makeSlot(4, vinByIndex(6), "RELEASED"),
      makeSlot(5, mockVehicles[27].vin, "BLOCKED", "압류 발견 (필수 ④)"), // BLOCKED idx=27
    ],
    recommendedReplacements: recommendForSize("MEDIUM", [
      vinByIndex(0),
      vinByIndex(1),
      vinByIndex(2),
      vinByIndex(6),
      mockVehicles[27].vin,
    ]),
    createdAt: "2026-04-22T10:00:00Z",
    updatedAt: "2026-04-27T08:00:00Z",
  },
  // ② D-1 100% 완료
  {
    id: "ctn-002",
    containerNo: "KKFU9999999",
    destinationCountry: "AE",
    destinationPort: "Jebel Ali",
    destinationLabel: "UAE 두바이",
    etd: "2026-04-28",
    capacity: 5,
    slots: [
      makeSlot(1, vinByIndex(8), "RELEASED"),
      makeSlot(2, vinByIndex(16), "RELEASED"),
      makeSlot(3, vinByIndex(13), "RELEASED"),
      makeSlot(4, vinByIndex(4), "RELEASED"),
      makeSlot(5, vinByIndex(18), "RELEASED"),
    ],
    recommendedReplacements: [],
    createdAt: "2026-04-21T10:00:00Z",
    updatedAt: "2026-04-27T08:00:00Z",
  },
  // ③ D-5 60% (3/5 릴리즈)
  {
    id: "ctn-003",
    containerNo: "KMTU8888888",
    destinationCountry: "RU",
    destinationPort: "Vladivostok",
    destinationLabel: "러시아 블라디",
    etd: "2026-05-02",
    capacity: 5,
    slots: [
      makeSlot(1, vinByIndex(5), "RELEASED"),
      makeSlot(2, vinByIndex(20), "RELEASED"),
      makeSlot(3, vinByIndex(9), "RELEASED"),
      makeSlot(4, vinByIndex(12), "PENDING"),
      makeSlot(5, undefined, "EMPTY"),
    ],
    recommendedReplacements: recommendForSize("MEDIUM", [
      vinByIndex(5), vinByIndex(20), vinByIndex(9), vinByIndex(12),
    ]),
    createdAt: "2026-04-23T10:00:00Z",
    updatedAt: "2026-04-27T08:00:00Z",
  },
  // ④ D-7 40%
  {
    id: "ctn-004",
    containerNo: "KMTU7777777",
    destinationCountry: "VN",
    destinationPort: "Ho Chi Minh",
    destinationLabel: "베트남 호치민",
    etd: "2026-05-04",
    capacity: 5,
    slots: [
      makeSlot(1, vinByIndex(3), "RELEASED"),
      makeSlot(2, vinByIndex(7), "RELEASED"),
      makeSlot(3, vinByIndex(14), "PENDING"),
      makeSlot(4, undefined, "EMPTY"),
      makeSlot(5, undefined, "EMPTY"),
    ],
    recommendedReplacements: recommendForSize("SMALL", [
      vinByIndex(3), vinByIndex(7), vinByIndex(14),
    ]),
    createdAt: "2026-04-24T10:00:00Z",
    updatedAt: "2026-04-27T08:00:00Z",
  },
  // ⑤ D-10 80%
  {
    id: "ctn-005",
    containerNo: "KKFU5555555",
    destinationCountry: "AE",
    destinationPort: "Sharjah",
    destinationLabel: "UAE 샤르자",
    etd: "2026-05-07",
    capacity: 5,
    slots: [
      makeSlot(1, vinByIndex(13), "PENDING"),
      makeSlot(2, vinByIndex(17), "RELEASED"),
      makeSlot(3, vinByIndex(8), "RELEASED"),
      makeSlot(4, vinByIndex(20), "RELEASED"),
      makeSlot(5, undefined, "EMPTY"),
    ],
    recommendedReplacements: recommendForSize("LARGE", [
      vinByIndex(13), vinByIndex(17), vinByIndex(8), vinByIndex(20),
    ]),
    createdAt: "2026-04-25T10:00:00Z",
    updatedAt: "2026-04-27T08:00:00Z",
  },
  // ⑥ D-12 40%
  {
    id: "ctn-006",
    containerNo: "KMTU3333333",
    destinationCountry: "RU",
    destinationPort: "Vladivostok",
    destinationLabel: "러시아 블라디",
    etd: "2026-05-09",
    capacity: 5,
    slots: [
      makeSlot(1, vinByIndex(10), "PENDING"),
      makeSlot(2, vinByIndex(11), "PENDING"),
      makeSlot(3, undefined, "EMPTY"),
      makeSlot(4, undefined, "EMPTY"),
      makeSlot(5, undefined, "EMPTY"),
    ],
    recommendedReplacements: recommendForSize("MEDIUM", [vinByIndex(10), vinByIndex(11)]),
    createdAt: "2026-04-26T10:00:00Z",
    updatedAt: "2026-04-27T08:00:00Z",
  },
  // ⑦ D-21 20% (신규)
  {
    id: "ctn-007",
    containerNo: "KKFU2222222",
    destinationCountry: "CN",
    destinationPort: "Qingdao",
    destinationLabel: "중국 청도",
    etd: "2026-05-18",
    capacity: 5,
    slots: [
      makeSlot(1, vinByIndex(15), "PENDING"),
      makeSlot(2, undefined, "EMPTY"),
      makeSlot(3, undefined, "EMPTY"),
      makeSlot(4, undefined, "EMPTY"),
      makeSlot(5, undefined, "EMPTY"),
    ],
    recommendedReplacements: recommendForSize("SMALL", [vinByIndex(15)]),
    createdAt: "2026-04-27T10:00:00Z",
    updatedAt: "2026-04-27T10:00:00Z",
  },
  // ⑧ D-28 20%
  {
    id: "ctn-008",
    containerNo: "KMTU4444444",
    destinationCountry: "ET",
    destinationPort: "Djibouti",
    destinationLabel: "에티오피아 지부티",
    etd: "2026-05-25",
    capacity: 5,
    slots: [
      makeSlot(1, vinByIndex(21), "PENDING"),
      makeSlot(2, undefined, "EMPTY"),
      makeSlot(3, undefined, "EMPTY"),
      makeSlot(4, undefined, "EMPTY"),
      makeSlot(5, undefined, "EMPTY"),
    ],
    recommendedReplacements: recommendForSize("SMALL", [vinByIndex(21)]),
    createdAt: "2026-04-27T10:00:00Z",
    updatedAt: "2026-04-27T10:00:00Z",
  },
];

/** 컨테이너 D-N 임박순 정렬 */
export function sortContainersByEtd(list: Container[] = mockContainers): Container[] {
  return [...list].sort((a, b) => a.etd.localeCompare(b.etd));
}
