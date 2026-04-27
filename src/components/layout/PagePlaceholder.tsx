type Props = {
  title: string;
  /** 다음 단계에서 어떤 작업이 채워지는지 안내 */
  description: string;
  /** URL 파라미터 등 표시할 보조 정보 */
  meta?: string;
};

/**
 * 아직 구현되지 않은 페이지의 placeholder.
 * Phase B 에서 5개 라우트가 404 없이 동작하도록 하기 위한 임시 컴포넌트.
 * Phase C/D 진행 시 각 페이지가 본 컴포넌트를 대체한다.
 */
export function PagePlaceholder({ title, description, meta }: Props) {
  return (
    <div className="px-8 py-6">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">
            {title}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{description}</p>
          {meta && (
            <p className="mt-2 font-mono text-xs text-slate-500">{meta}</p>
          )}
        </header>
        <div className="rounded-lg border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <p className="text-sm text-slate-500">페이지 컨텐츠 자리</p>
        </div>
      </div>
    </div>
  );
}
