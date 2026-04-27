import { ContainerListSidebar } from "@/components/container/ContainerListSidebar";

/**
 * 컨테이너 페이지 공통 레이아웃 (좌측 리스트 + 우측 상세).
 * /containers 자체 또는 /containers/[id] 로 진입 시 좌측 리스트 공유.
 */
export default function ContainersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid h-[calc(100vh-3.5rem)] grid-cols-[20rem_1fr]">
      <ContainerListSidebar />
      <section className="overflow-y-auto bg-slate-50">{children}</section>
    </div>
  );
}
