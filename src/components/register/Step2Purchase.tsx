"use client";

import { useFormContext } from "react-hook-form";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { formatKrw } from "@/lib/format";
import type { VehicleRegisterFormValues } from "@/lib/forms/vehicle-register-schema";
import { type PurchaseType } from "@/types";

const TYPES: {
  key: PurchaseType;
  title: string;
  desc: string;
}[] = [
  { key: "BUSINESS", title: "사업자", desc: "세금계산서 (10% 전액 공제)" },
  { key: "INDIVIDUAL_CASH", title: "개인 현금", desc: "의제공제 10/110" },
  { key: "AUCTION", title: "경매", desc: "낙찰서" },
  { key: "EXEMPT_SIMPLE", title: "면세·간이", desc: "영수증" },
];

export function Step2Purchase() {
  const { register, watch, setValue } =
    useFormContext<VehicleRegisterFormValues>();
  const type = watch("purchaseType");
  const price = watch("price") ?? 0;

  // 의제공제 = 매입가 × 10/110 (사업자 외 모든 유형)
  const isDeemed = type !== "BUSINESS";
  const deemed = isDeemed ? Math.floor((price * 10) / 110) : 0;

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label>매입 유형 *</Label>
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          {TYPES.map((t) => (
            <Card
              key={t.key}
              className={cn(
                "cursor-pointer border-2 p-3 transition-colors",
                type === t.key
                  ? "border-sky-700 bg-sky-50"
                  : "border-slate-200 hover:bg-slate-50",
              )}
              onClick={() => setValue("purchaseType", t.key)}
            >
              <CardContent className="p-0 text-sm">
                <p className="font-semibold text-slate-900">{t.title}</p>
                <p className="mt-0.5 text-[11px] text-slate-500">{t.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="vendorName">매도인 이름 *</Label>
          <Input id="vendorName" {...register("vendorName")} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="vendorPhone">연락처</Label>
          <Input
            id="vendorPhone"
            type="tel"
            {...register("vendorPhone")}
            placeholder="010-0000-0000"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="vendorAddress">매도인 주소</Label>
        <Input id="vendorAddress" {...register("vendorAddress")} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="price">매입가 (원) *</Label>
          <Input
            id="price"
            type="number"
            {...register("price", { valueAsNumber: true })}
            placeholder="11000000"
            className="tabular-nums"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="purchaseDate">매입일 *</Label>
          <Input
            id="purchaseDate"
            type="date"
            {...register("purchaseDate")}
          />
        </div>
      </div>

      {isDeemed && price > 0 && (
        <div className="rounded-md border border-sky-200 bg-sky-50 px-3 py-2.5 text-sm">
          <p className="text-xs font-medium text-sky-800">
            의제매입세액공제 (자동 계산)
          </p>
          <p className="mt-0.5 font-semibold text-sky-900">
            {formatKrw(deemed)}{" "}
            <span className="text-xs font-normal text-sky-700">
              (= {price.toLocaleString("ko-KR")} × 10/110)
            </span>
          </p>
        </div>
      )}
    </div>
  );
}
