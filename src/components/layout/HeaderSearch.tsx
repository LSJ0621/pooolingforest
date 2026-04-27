"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

/**
 * 헤더 검색 인풋. Phase B 에서는 placeholder만 — 자동완성 인터랙션은 추후.
 */
export function HeaderSearch() {
  return (
    <div className="relative w-full max-w-md">
      <Search
        size={16}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        aria-hidden
      />
      <Input
        type="search"
        placeholder="VIN · 차종 검색"
        aria-label="VIN 또는 차종으로 검색"
        className="pl-9 bg-white"
      />
    </div>
  );
}
