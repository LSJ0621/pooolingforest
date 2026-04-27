import { Ship } from "lucide-react";
import { sortContainersByEtd, mockContainers } from "@/lib/mock";
import { ContainerProgressCard } from "./ContainerProgressCard";

/**
 * 좌측 컨테이너 리스트 사이드바.
 * docs/design/04-container.md §④① 참고.
 */
export function ContainerListSidebar() {
  const list = sortContainersByEtd(mockContainers);

  return (
    <aside className="flex h-full flex-col border-r bg-white">
      <header className="flex items-center justify-between border-b px-4 py-3">
        <div className="flex items-center gap-2">
          <Ship size={16} className="text-slate-700" aria-hidden />
          <h2 className="text-sm font-semibold text-slate-900">컨테이너</h2>
        </div>
        <span className="text-xs tabular-nums text-slate-500">
          {list.length}개
        </span>
      </header>
      <div className="flex flex-1 flex-col gap-2 overflow-y-auto p-3">
        {list.map((c) => (
          <ContainerProgressCard key={c.id} container={c} />
        ))}
      </div>
    </aside>
  );
}
