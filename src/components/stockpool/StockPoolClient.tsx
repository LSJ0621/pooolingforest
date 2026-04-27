"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VehicleCard } from "@/components/vehicle/VehicleCard";
import {
  StockPoolFilterBar,
  type StockSort,
  type StockView,
} from "./StockPoolFilterBar";
import { StockPoolTable } from "./StockPoolTable";
import { CartSidebar } from "./CartSidebar";
import type { ContainerSize, Vehicle } from "@/types";

type Props = {
  vehicles: Vehicle[];
};

const STORAGE_KEY = "pf:stock-cart";
const VIEW_KEY = "pf:stock-view";

/**
 * 재고 풀 페이지의 클라이언트 wrapper.
 * 필터·뷰·카트 상태를 한 곳에서 관리.
 */
export function StockPoolClient({ vehicles }: Props) {
  const router = useRouter();

  const [destination, setDestination] = useState<string>("ALL");
  const [size, setSize] = useState<"ALL" | ContainerSize>("ALL");
  const [sort, setSort] = useState<StockSort>("verifiedAtDesc");
  const [view, setView] = useState<StockView>("grid");
  const [cartVins, setCartVins] = useState<string[]>([]);

  // 초기 localStorage 로드
  useEffect(() => {
    try {
      const v = localStorage.getItem(VIEW_KEY);
      if (v === "table" || v === "grid") setView(v);
      const c = localStorage.getItem(STORAGE_KEY);
      if (c) {
        const parsed = JSON.parse(c) as string[];
        if (Array.isArray(parsed)) setCartVins(parsed.filter(Boolean));
      }
    } catch {
      // ignore
    }
  }, []);

  // 카트 저장
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartVins));
    } catch {
      // ignore
    }
  }, [cartVins]);

  // 뷰 저장
  useEffect(() => {
    try {
      localStorage.setItem(VIEW_KEY, view);
    } catch {
      // ignore
    }
  }, [view]);

  // 목적지 옵션 — 차량들의 sales.buyerCountry 유니크 + 라벨
  const destinations = useMemo(() => {
    const map = new Map<string, string>([
      ["CN", "중국"],
      ["RU", "러시아"],
      ["VN", "베트남"],
      ["AE", "UAE"],
      ["DE", "독일"],
      ["ET", "에티오피아"],
    ]);
    const codes = new Set<string>();
    for (const v of vehicles) {
      if (v.sales?.buyerCountry) codes.add(v.sales.buyerCountry);
    }
    return [...codes].map((code) => ({
      code,
      label: map.get(code) ?? code,
    }));
  }, [vehicles]);

  // 필터링 + 정렬
  const filtered = useMemo(() => {
    let list = vehicles;
    if (destination !== "ALL") {
      list = list.filter((v) => v.sales?.buyerCountry === destination);
    }
    if (size !== "ALL") {
      list = list.filter((v) => v.size === size);
    }
    list = [...list];
    switch (sort) {
      case "verifiedAtDesc":
        list.sort((a, b) =>
          b.purchase.purchaseDate.localeCompare(a.purchase.purchaseDate),
        );
        break;
      case "priceAsc":
        list.sort((a, b) => a.purchase.price - b.purchase.price);
        break;
      case "priceDesc":
        list.sort((a, b) => b.purchase.price - a.purchase.price);
        break;
      case "modelAsc":
        list.sort((a, b) => a.model.localeCompare(b.model, "ko-KR"));
        break;
    }
    return list;
  }, [vehicles, destination, size, sort]);

  const cartVehicles = useMemo(
    () =>
      cartVins
        .map((vin) => vehicles.find((v) => v.vin === vin))
        .filter((v): v is Vehicle => !!v),
    [cartVins, vehicles],
  );
  const cartSet = useMemo(() => new Set(cartVins), [cartVins]);

  const toggleCart = (vin: string) => {
    setCartVins((prev) =>
      prev.includes(vin) ? prev.filter((v) => v !== vin) : [...prev, vin],
    );
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_20rem]">
      <div className="space-y-4">
        <StockPoolFilterBar
          total={vehicles.length}
          filtered={filtered.length}
          destination={destination}
          size={size}
          sort={sort}
          view={view}
          destinations={destinations}
          onChange={(next) => {
            if (next.destination !== undefined) setDestination(next.destination);
            if (next.size !== undefined) setSize(next.size);
            if (next.sort !== undefined) setSort(next.sort);
            if (next.view !== undefined) setView(next.view);
          }}
        />

        {filtered.length === 0 ? (
          <div className="rounded-md border border-dashed bg-white px-6 py-16 text-center">
            <p className="text-sm text-slate-700">필터 결과 0대</p>
            <Button
              variant="ghost"
              size="sm"
              className="mt-2"
              onClick={() => {
                setDestination("ALL");
                setSize("ALL");
              }}
            >
              필터 초기화
            </Button>
          </div>
        ) : view === "grid" ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {filtered.map((v) => {
              const inCart = cartSet.has(v.vin);
              return (
                <VehicleCard
                  key={v.vin}
                  vehicle={v}
                  selected={inCart}
                  onToggleSelect={() => toggleCart(v.vin)}
                  onClick={() => router.push(`/vehicles/${v.vin}`)}
                  actionSlot={
                    <Button
                      size="sm"
                      variant={inCart ? "secondary" : "outline"}
                      onClick={() => toggleCart(v.vin)}
                    >
                      {inCart ? (
                        <>
                          <Check size={12} aria-hidden />
                          담김
                        </>
                      ) : (
                        <>
                          <Plus size={12} aria-hidden />
                          카트에 추가
                        </>
                      )}
                    </Button>
                  }
                />
              );
            })}
          </div>
        ) : (
          <StockPoolTable
            vehicles={filtered}
            selectedVins={cartSet}
            onToggle={toggleCart}
          />
        )}
      </div>

      <CartSidebar
        vehicles={cartVehicles}
        onRemove={toggleCart}
        onClear={() => setCartVins([])}
      />
    </div>
  );
}
