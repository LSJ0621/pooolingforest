import { MatchingGrid } from "@/components/dashboard/MatchingGrid";

/**
 * 매칭 검사 페이지 — 외부감사 표본 응답용.
 *
 * 매입-매출 매칭 그리드를 메인 대시보드에서 분리해 별도 라우트로 운영.
 * 평소가 아닌 외부감사 표본 요청 시점에만 들어와 즉시 답변하는 용도.
 *
 * docs/design/01-main-dashboard.md §④ (이전) 매칭 그리드 명세 그대로 재사용.
 */
export default function AuditPage() {
  return (
    <div className="px-8 py-6">
      <div className="mx-auto max-w-7xl space-y-5">
        <header>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">
            매칭 검사
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            매입-매출 매칭 결과를 한 표로 확인합니다. 외부감사 표본 요청에 즉시
            응답할 수 있도록 VIN 검색·정렬을 제공합니다.
          </p>
        </header>

        <MatchingGrid />
      </div>
    </div>
  );
}
