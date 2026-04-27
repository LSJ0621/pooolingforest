/**
 * 메인 대시보드 — Phase B 단계에선 placeholder.
 * Phase C1~C4 에서 KPI / 알람 큐 / 승인 큐 / 매칭 그리드를 채운다.
 */
export default function HomePage() {
  return (
    <div className="px-8 py-6">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">
            메인 대시보드
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Phase C 단계에서 KPI · 알람 큐 · 선적 릴리즈 승인 큐 · 매칭 그리드를
            채웁니다.
          </p>
        </header>
        <div className="rounded-lg border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <p className="text-sm text-slate-500">대시보드 위젯 자리</p>
        </div>
      </div>
    </div>
  );
}
