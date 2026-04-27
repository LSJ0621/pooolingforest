"use client";

import { useFormContext } from "react-hook-form";
import { Camera, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { VehicleRegisterFormValues } from "@/lib/forms/vehicle-register-schema";

const SLOTS = [
  {
    key: "photoFront" as const,
    title: "전면",
    guide: "차량 정면 전체 (번호판 포함)",
  },
  { key: "photoRear" as const, title: "후면", guide: "차량 후면 전체" },
  { key: "photoLeft" as const, title: "좌측면", guide: "측면 전체" },
  { key: "photoRight" as const, title: "우측면", guide: "측면 전체" },
  {
    key: "photoDashboard" as const,
    title: "계기판",
    guide: "주행거리 숫자 선명",
  },
  {
    key: "photoVinPlate" as const,
    title: "VIN 각인",
    guide: "엔진룸/B필러 각인",
  },
];

/**
 * Step 5 — 차량 사진 6장.
 * 클레임 방어 + 외부감사 대응에 필수.
 */
export function Step5Photos() {
  const { watch, setValue } = useFormContext<VehicleRegisterFormValues>();
  const have = SLOTS.filter((s) => watch(s.key)).length;

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        진행{" "}
        <span className="font-semibold text-slate-900 tabular-nums">
          {have}
        </span>
        /6 — 클레임 방어 및 외부감사 대응에 필수입니다.
      </p>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {SLOTS.map((slot) => {
          const done = watch(slot.key) === true;
          return (
            <button
              key={slot.key}
              type="button"
              onClick={() => setValue(slot.key, !done)}
              className={cn(
                "flex aspect-[4/3] flex-col items-center justify-center gap-1.5 rounded-md border-2 px-3 py-3 text-center transition-colors",
                done
                  ? "border-green-400 bg-green-50/60"
                  : "border-dashed border-slate-300 bg-slate-50/60 hover:border-slate-400",
              )}
            >
              {done ? (
                <Check size={24} className="text-green-600" aria-hidden />
              ) : (
                <Camera size={24} className="text-slate-400" aria-hidden />
              )}
              <p className="text-sm font-semibold text-slate-900">
                {slot.title}
              </p>
              <p className="text-[10px] text-slate-500">{slot.guide}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
