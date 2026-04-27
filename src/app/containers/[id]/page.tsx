import { PagePlaceholder } from "@/components/layout/PagePlaceholder";

type Params = { params: Promise<{ id: string }> };

export default async function ContainerDetailPage({ params }: Params) {
  const { id } = await params;
  return (
    <PagePlaceholder
      title="컨테이너 상세"
      description="Phase D3 단계에서 5칸 슬롯 시각화·차단 차량 패널·대체 추천을 구현합니다."
      meta={`ID: ${id}`}
    />
  );
}
