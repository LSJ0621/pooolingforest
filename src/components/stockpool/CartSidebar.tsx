"use client";

import { useState } from "react";
import { ShoppingCart, X, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { formatKrw, formatVin } from "@/lib/format";
import {
  CONTAINER_SIZE_LABEL,
  type ContainerSize,
  type Vehicle,
} from "@/types";
import { CartSubmitDialog } from "./CartSubmitDialog";

type Props = {
  vehicles: Vehicle[];
  onRemove: (vin: string) => void;
  onClear: () => void;
};

const DESTINATIONS: { code: string; label: string }[] = [
  { code: "CN", label: "중국 청도" },
  { code: "RU", label: "러시아 블라디" },
  { code: "VN", label: "베트남 호치민" },
  { code: "AE", label: "UAE 두바이" },
  { code: "ET", label: "에티오피아 지부티" },
];

const CAPACITY = 5;

/**
 * 재고 풀 우측 sticky 편성 카트.
 * 5대 도달 시 펄스 + 토스트, 사이즈 혼합 시 경고.
 */
export function CartSidebar({ vehicles, onRemove, onClear }: Props) {
  const [destination, setDestination] = useState<string>("");
  const [etd, setEtd] = useState<string>("");
  const [submitOpen, setSubmitOpen] = useState(false);

  const count = vehicles.length;
  const pct = Math.min(100, Math.round((count / CAPACITY) * 100));
  const totalPrice = vehicles.reduce((sum, v) => sum + v.purchase.price, 0);
  const sizes = new Set(vehicles.map((v) => v.size));
  const sizeWarn =
    sizes.has("LARGE" as ContainerSize) && sizes.has("SMALL" as ContainerSize);
  const ready = count >= 1 && destination !== "" && etd !== "";

  const destLabel =
    DESTINATIONS.find((d) => d.code === destination)?.label ?? "—";

  return (
    <Card className="sticky top-6 flex h-fit max-h-[calc(100vh-3rem)] flex-col">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 border-b px-4 py-3">
        <div className="flex items-center gap-2">
          <ShoppingCart size={16} className="text-slate-700" aria-hidden />
          <h2 className="text-sm font-semibold text-slate-900">편성 카트</h2>
          <span className="text-xs tabular-nums text-slate-500">
            {count} / {CAPACITY}
          </span>
        </div>
        {count > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="text-xs text-slate-500 hover:text-slate-700"
          >
            비우기
          </button>
        )}
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-3 overflow-hidden p-4">
        <Progress
          value={pct}
          className={cn(
            "h-1.5",
            count >= CAPACITY && "motion-safe:animate-pulse",
          )}
        />

        {count === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-2 py-8 text-center">
            <ShoppingCart size={28} className="text-slate-300" aria-hidden />
            <p className="text-sm text-slate-700">카트가 비어 있습니다</p>
            <p className="text-xs text-slate-500">
              차량을 선택해서 카트에 추가하세요.
            </p>
          </div>
        ) : (
          <div className="-mr-1 flex max-h-72 flex-col gap-1.5 overflow-y-auto pr-1">
            {vehicles.map((v) => (
              <div
                key={v.vin}
                className="flex items-center justify-between gap-2 rounded-md border bg-slate-50/60 px-2.5 py-1.5"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium text-slate-900">
                    {v.model}
                  </p>
                  <p className="font-mono text-[10px] text-slate-500">
                    {formatVin(v.vin, true)} · {CONTAINER_SIZE_LABEL[v.size]}
                  </p>
                </div>
                <span className="shrink-0 tabular-nums text-xs text-slate-700">
                  {formatKrw(v.purchase.price)}
                </span>
                <button
                  type="button"
                  onClick={() => onRemove(v.vin)}
                  aria-label="카트에서 제거"
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X size={12} aria-hidden />
                </button>
              </div>
            ))}
          </div>
        )}

        {sizeWarn && (
          <div className="flex items-start gap-1.5 rounded-md border border-yellow-200 bg-yellow-50 px-2.5 py-2 text-xs">
            <AlertTriangle
              size={12}
              className="mt-0.5 shrink-0 text-yellow-600"
              aria-hidden
            />
            <span className="text-yellow-800">
              Large + Small 혼합 — 부킹 펑크 위험. 사이즈 일관 권장.
            </span>
          </div>
        )}

        {count > 0 && (
          <div className="flex items-center justify-between border-t pt-2 text-xs">
            <span className="text-slate-500">총 매입가</span>
            <span className="font-semibold tabular-nums text-slate-900">
              {formatKrw(totalPrice)}
            </span>
          </div>
        )}

        <div className="space-y-2">
          <div className="space-y-1">
            <Label htmlFor="cart-destination" className="text-xs">
              목적지 *
            </Label>
            <Select
              value={destination}
              onValueChange={(v) => setDestination(v ?? "")}
            >
              <SelectTrigger id="cart-destination" className="h-8 text-xs">
                <SelectValue placeholder="선택" />
              </SelectTrigger>
              <SelectContent>
                {DESTINATIONS.map((d) => (
                  <SelectItem key={d.code} value={d.code}>
                    {d.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1">
            <Label htmlFor="cart-etd" className="text-xs">
              출항 예정일 *
            </Label>
            <Input
              id="cart-etd"
              type="date"
              value={etd}
              onChange={(e) => setEtd(e.target.value)}
              className="h-8 text-xs"
            />
          </div>
        </div>

        <Button
          type="button"
          onClick={() => setSubmitOpen(true)}
          disabled={!ready}
          className={cn(
            "w-full bg-sky-700 text-white hover:bg-sky-800",
            count >= CAPACITY && "motion-safe:animate-pulse",
          )}
        >
          컨테이너 편성하기
        </Button>
      </CardContent>

      <CartSubmitDialog
        vehicles={vehicles}
        destinationLabel={destLabel}
        etd={etd}
        open={submitOpen}
        onOpenChange={setSubmitOpen}
        onConfirmed={onClear}
      />
    </Card>
  );
}
