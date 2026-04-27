import { redirect } from "next/navigation";
import { sortContainersByEtd } from "@/lib/mock";

/**
 * /containers 진입 시 출항 임박 컨테이너로 자동 이동.
 * 좌측 사이드바 리스트는 layout 에서 항상 표시됨.
 */
export default function ContainersIndexPage() {
  const first = sortContainersByEtd()[0];
  if (first) redirect(`/containers/${first.id}`);

  return (
    <div className="px-8 py-12 text-center">
      <p className="text-sm text-slate-500">컨테이너가 없습니다.</p>
    </div>
  );
}
