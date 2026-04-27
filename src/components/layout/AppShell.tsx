import { TopHeader } from "./TopHeader";
import { SidebarNav } from "./SidebarNav";

type Props = {
  children: React.ReactNode;
};

/**
 * 앱 셸 — 모든 페이지의 공통 레이아웃.
 * Top Header (56px) + Left Sidebar (240px) + Main Content.
 *
 * docs/design/00-overview.md §2 페이지 맵 참고.
 */
export function AppShell({ children }: Props) {
  return (
    <div className="grid h-screen grid-cols-[15rem_1fr] grid-rows-[3.5rem_1fr] bg-slate-50">
      <div className="col-span-2 row-start-1">
        <TopHeader />
      </div>
      <aside className="row-start-2 overflow-y-auto border-r border-slate-200 bg-white">
        <SidebarNav />
      </aside>
      <main className="row-start-2 overflow-y-auto">{children}</main>
    </div>
  );
}
