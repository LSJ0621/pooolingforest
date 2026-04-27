"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type Props = {
  vin: string;
  className?: string;
};

/**
 * VIN 우측 복사 버튼.
 * 클릭 시 클립보드 복사 + 1.5초 동안 체크 아이콘 + 성공 토스트.
 */
export function VinCopyButton({ vin, className }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(vin);
      setCopied(true);
      toast.success("VIN이 클립보드에 복사되었습니다.");
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("복사에 실패했습니다. 다시 시도해주세요.");
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label="VIN 복사"
      className={cn(
        "inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-500 transition-colors",
        "hover:bg-slate-100 hover:text-slate-700",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700",
        className,
      )}
    >
      {copied ? (
        <Check size={14} className="text-green-600" aria-hidden />
      ) : (
        <Copy size={14} aria-hidden />
      )}
    </button>
  );
}
