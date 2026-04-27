"use client";

import { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import { CheckCircle2, XCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { VIN_ERROR_MESSAGE, validateVin } from "@/lib/vin";
import type { VehicleRegisterFormValues } from "@/lib/forms/vehicle-register-schema";

const MODEL_OPTIONS = [
  "현대 그랜저 IG",
  "현대 싼타페 TM",
  "현대 아반떼 CN7",
  "현대 쏘나타 DN8",
  "현대 코나 OS",
  "현대 팰리세이드 LX2",
  "기아 K8",
  "기아 K5 DL3",
  "기아 K3",
  "기아 K7",
  "기아 카니발 KA4",
  "BMW 5시리즈 G30",
  "Audi A4",
  "제네시스 G80 RG3",
];

/**
 * Step 1 — VIN + 차종 + 사이즈.
 * VIN 17자리 도달 시 즉시 검증.
 */
export function Step1VehicleBasic() {
  const { register, watch, setValue, formState } =
    useFormContext<VehicleRegisterFormValues>();
  const vin = watch("vin");
  const [vinResult, setVinResult] = useState<ReturnType<typeof validateVin>>();

  useEffect(() => {
    if (vin && vin.length === 17) {
      setVinResult(validateVin(vin));
    } else {
      setVinResult(undefined);
    }
  }, [vin]);

  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <Label htmlFor="vin">차대번호 (VIN) *</Label>
        <div className="relative">
          <Input
            id="vin"
            {...register("vin")}
            maxLength={17}
            placeholder="예: KMHD9410..."
            className={cn(
              "pr-10 font-mono uppercase tracking-wider",
              vinResult?.valid &&
                "border-green-500 focus-visible:ring-green-500",
              vinResult && !vinResult.valid &&
                "border-red-500 focus-visible:ring-red-500",
            )}
            onChange={(e) => {
              const upper = e.target.value.toUpperCase();
              e.target.value = upper;
              setValue("vin", upper, { shouldValidate: true });
            }}
          />
          {vinResult?.valid && (
            <CheckCircle2
              size={16}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-green-600"
              aria-hidden
            />
          )}
          {vinResult && !vinResult.valid && (
            <XCircle
              size={16}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-red-600"
              aria-hidden
            />
          )}
        </div>
        {vinResult?.valid && (
          <p className="text-xs text-green-700" role="status">
            ✓ 17자리 + 체크디지트 통과 ({vinResult.make}, {vinResult.country})
          </p>
        )}
        {vinResult && !vinResult.valid && (
          <p className="text-xs text-red-700" role="alert">
            {VIN_ERROR_MESSAGE[vinResult.reason]}
          </p>
        )}
        {!vinResult && vin && vin.length > 0 && vin.length < 17 && (
          <p className="text-xs text-slate-500">{vin.length}/17자리 입력 중</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="model">차종 *</Label>
          <Select
            value={watch("model") ?? ""}
            onValueChange={(v) =>
              v && setValue("model", v, { shouldValidate: true })
            }
          >
            <SelectTrigger id="model">
              <SelectValue placeholder="차종 선택" />
            </SelectTrigger>
            <SelectContent>
              {MODEL_OPTIONS.map((m) => (
                <SelectItem key={m} value={m}>
                  {m}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {formState.errors.model && (
            <p className="text-xs text-red-700" role="alert">
              {formState.errors.model.message as string}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="year">연식 *</Label>
          <Input
            id="year"
            type="number"
            {...register("year", { valueAsNumber: true })}
            placeholder="2022"
            className="tabular-nums"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="mileageKm">주행거리 (km) *</Label>
          <Input
            id="mileageKm"
            type="number"
            {...register("mileageKm", { valueAsNumber: true })}
            placeholder="50000"
            className="tabular-nums"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="color">색상</Label>
          <Input id="color" {...register("color")} placeholder="흰색" />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label>사이즈 (컨테이너 적재용) *</Label>
        <div className="flex gap-3">
          {(["SMALL", "MEDIUM", "LARGE"] as const).map((s) => (
            <label
              key={s}
              className={cn(
                "flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-md border px-3 py-2 text-sm transition-colors",
                watch("size") === s
                  ? "border-sky-700 bg-sky-50 text-sky-700"
                  : "border-slate-200 hover:bg-slate-50",
              )}
            >
              <input
                type="radio"
                value={s}
                {...register("size")}
                className="sr-only"
              />
              {s === "SMALL" ? "Small" : s === "MEDIUM" ? "Medium" : "Large"}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
