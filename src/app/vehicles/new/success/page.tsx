import Link from "next/link";
import { CheckCircle2, Home, Plus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

type SearchParams = { searchParams: Promise<{ vin?: string }> };

/**
 * 매집 등록 제출 완료 화면.
 * 차량 카드가 생성됐고 ② 증빙 수집 단계 진입했다는 안내.
 */
export default async function RegisterSuccessPage({
  searchParams,
}: SearchParams) {
  const { vin } = await searchParams;

  return (
    <div className="px-8 py-12">
      <Card className="mx-auto max-w-md text-center">
        <CardContent className="space-y-4 px-6 py-10">
          <CheckCircle2
            size={56}
            className="mx-auto text-green-600"
            aria-hidden
          />
          <div className="space-y-1.5">
            <h1 className="text-xl font-bold text-slate-950">
              매집 등록이 완료되었습니다
            </h1>
            <p className="text-sm text-slate-600">
              차량 카드를 생성했고 ② 증빙 수집 단계로 진입했습니다.
            </p>
          </div>

          {vin && (
            <div className="rounded-md border bg-slate-50 px-3 py-2.5 text-xs">
              <p className="font-mono text-slate-700">{vin}</p>
            </div>
          )}

          <div className="flex flex-col gap-2 pt-2">
            {vin && (
              <Link
                href={`/vehicles/${vin}`}
                className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-md bg-sky-700 text-sm font-medium text-white transition-colors hover:bg-sky-800"
              >
                차량 상세 보기 →
              </Link>
            )}
            <Link
              href="/vehicles/new"
              className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-white text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              <Plus size={14} aria-hidden />새 차량 등록
            </Link>
            <Link
              href="/"
              className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-md text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100"
            >
              <Home size={14} aria-hidden />
              메인 대시보드
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
