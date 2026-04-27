"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 0 → to 까지 카운트업.
 *
 * - 페이지 첫 진입 시 1회만 실행. 같은 컴포넌트 인스턴스에서 재호출되어도 즉시 최종값 표시.
 * - `prefers-reduced-motion: reduce` 환경에서는 즉시 최종값으로.
 *
 * docs/design/00-design-system.md §7 모션 가이드 참고.
 */
export function useCountUp(to: number, durationMs = 800): number {
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) {
      setValue(to);
      return;
    }
    startedRef.current = true;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setValue(to);
      return;
    }

    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(to * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, durationMs]);

  return value;
}
