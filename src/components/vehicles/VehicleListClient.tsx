"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo, useState } from "react";
import { getVehicleBucket } from "@/lib/vehicle-bucket";
import { VEHICLE_BUCKET_ORDER, type Vehicle } from "@/types";
import { VehicleListFilters, type FilterValue } from "./VehicleListFilters";
import { VehicleListPagination } from "./VehicleListPagination";
import { VehicleListTable } from "./VehicleListTable";

const PAGE_SIZE = 20;

type Props = {
  vehicles: Vehicle[];
};

const BUCKET_ALL: FilterValue[] = ["all", ...VEHICLE_BUCKET_ORDER];

/**
 * 차량 관리 페이지 클라이언트 셸.
 * - URL query (`?bucket=verified&q=KMHD&page=2`) 와 양방향 동기화
 * - 필터·검색·페이지네이션 상태 관리
 *
 * 회계 승인·승인 취소는 차량 상세 페이지의 헤더 CTA 에서 처리한다.
 * (차량 관리 테이블은 행 클릭으로 상세 진입하는 단일 동선)
 */
export function VehicleListClient({ vehicles }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialBucket = parseBucket(searchParams.get("bucket"));
  const initialQuery = searchParams.get("q") ?? "";
  const initialPage = parsePage(searchParams.get("page"));

  const [bucket, setBucket] = useState<FilterValue>(initialBucket);
  const [query, setQuery] = useState<string>(initialQuery);
  const [page, setPage] = useState<number>(initialPage);

  // ── URL 동기화 ──
  const syncUrl = useCallback(
    (next: { bucket?: FilterValue; q?: string; page?: number }) => {
      const params = new URLSearchParams(searchParams.toString());
      const nextBucket = next.bucket ?? bucket;
      const nextQuery = next.q ?? query;
      const nextPage = next.page ?? page;
      if (nextBucket === "all") params.delete("bucket");
      else params.set("bucket", nextBucket);
      if (nextQuery.trim() === "") params.delete("q");
      else params.set("q", nextQuery.trim());
      if (nextPage <= 1) params.delete("page");
      else params.set("page", String(nextPage));
      const qs = params.toString();
      router.replace(qs ? `/vehicles?${qs}` : "/vehicles", { scroll: false });
    },
    [bucket, query, page, router, searchParams],
  );

  // ── Bucket별 카운트 (검색어와 무관, 전체 차량 기준) ──
  const counts = useMemo<Record<FilterValue, number>>(() => {
    const base: Record<FilterValue, number> = {
      all: vehicles.length,
      sold: 0,
      approved: 0,
      verified: 0,
      warning: 0,
      blocked: 0,
    };
    for (const v of vehicles) {
      base[getVehicleBucket(v)] += 1;
    }
    return base;
  }, [vehicles]);

  // ── 필터링 + 정렬 ──
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return vehicles
      .filter((v) => bucket === "all" || getVehicleBucket(v) === bucket)
      .filter((v) =>
        q === ""
          ? true
          : v.vin.toLowerCase().includes(q) || v.model.toLowerCase().includes(q),
      )
      .slice()
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [vehicles, bucket, query]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const pageStart = (safePage - 1) * PAGE_SIZE;
  const pageVehicles = filtered.slice(pageStart, pageStart + PAGE_SIZE);

  // ── Handlers ──
  const handleBucketChange = (next: FilterValue) => {
    setBucket(next);
    setPage(1);
    syncUrl({ bucket: next, page: 1 });
  };

  const handleQueryChange = (q: string) => {
    setQuery(q);
    setPage(1);
    syncUrl({ q, page: 1 });
  };

  const handlePageChange = (next: number) => {
    setPage(next);
    syncUrl({ page: next });
  };

  return (
    <div className="space-y-4">
      <VehicleListFilters
        selected={bucket}
        onSelect={handleBucketChange}
        counts={counts}
        query={query}
        onQueryChange={handleQueryChange}
      />
      <VehicleListTable vehicles={pageVehicles} />
      <VehicleListPagination
        page={safePage}
        pageCount={pageCount}
        totalCount={filtered.length}
        pageSize={PAGE_SIZE}
        onPageChange={handlePageChange}
      />
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// URL query 파서
// ─────────────────────────────────────────────────────────

function parseBucket(raw: string | null): FilterValue {
  if (!raw) return "all";
  return BUCKET_ALL.includes(raw as FilterValue) ? (raw as FilterValue) : "all";
}

function parsePage(raw: string | null): number {
  if (!raw) return 1;
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) && n >= 1 ? n : 1;
}
