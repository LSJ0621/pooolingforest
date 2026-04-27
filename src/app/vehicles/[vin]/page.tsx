import { PagePlaceholder } from "@/components/layout/PagePlaceholder";

type Params = { params: Promise<{ vin: string }> };

export default async function VehicleDetailPage({ params }: Params) {
  const { vin } = await params;
  return (
    <PagePlaceholder
      title="차량 상세"
      description="Phase D1 단계에서 헤더·매입/매출 카드·13개 체크리스트·하단 탭을 구현합니다."
      meta={`VIN: ${vin}`}
    />
  );
}
