import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle2, AlertTriangle, XCircle, Info } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-5xl space-y-8">
        {/* 헤더 */}
        <header className="space-y-2">
          <Badge variant="outline" className="text-xs">
            셋업 확인 페이지
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">
            스마트 중고차 수출 ERP
          </h1>
          <p className="text-sm text-slate-600">
            (주)케이오토글로벌 — 매집부터 선적 릴리즈 승인까지 한 화면에서
            통제하는 회계 대시보드
          </p>
        </header>

        {/* 셋업 체크 */}
        <Card>
          <CardHeader>
            <CardTitle>셋업 상태</CardTitle>
            <CardDescription>
              Next.js 15 + Tailwind 4 + shadcn/ui + Pretendard 폰트 적용
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>
              <span className="font-medium">포트:</span> 4000
            </p>
            <p>
              <span className="font-medium">한국어 폰트:</span> Pretendard
              Variable
            </p>
            <p>
              <span className="font-medium">VIN 예시 (mono):</span>{" "}
              <code className="font-mono text-xs">KMHD941ABFU123456</code>
            </p>
            <p className="tabular">
              <span className="font-medium">금액 (tabular):</span> ₩1,100만 원 →
              의제공제 ₩1,000,000
            </p>
          </CardContent>
        </Card>

        {/* 신호등 색상 토큰 검증 */}
        <Card>
          <CardHeader>
            <CardTitle>차량 상태 3분류 — 신호등 색상 검증</CardTitle>
            <CardDescription>
              디자인 시스템 §2.2 — 모든 페이지에서 일관 사용
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3 rounded-md border-l-4 border-green-600 bg-green-50 p-3">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
              <div>
                <p className="font-medium text-slate-950">검증 완료</p>
                <p className="text-xs text-slate-600">
                  필수 8개 모두 통과 + 주의 0건 → 즉시 릴리즈 승인 가능
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-md border-l-4 border-yellow-500 bg-yellow-50 p-3">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
              <div>
                <p className="font-medium text-slate-950">주의 필요</p>
                <p className="text-xs text-slate-600">
                  필수 8개 통과 + 주의 1건 이상 → 회계 확인 후 승인
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-md border-l-4 border-red-600 bg-red-50 p-3">
              <XCircle className="h-5 w-5 text-red-600" />
              <div>
                <p className="font-medium text-slate-950">차단</p>
                <p className="text-xs text-slate-600">
                  필수 8개 중 1건 이상 실패 → 릴리즈 승인 불가
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-md border-l-4 border-sky-600 bg-sky-50 p-3">
              <Info className="h-5 w-5 text-sky-600" />
              <div>
                <p className="font-medium text-slate-950">정보</p>
                <p className="text-xs text-slate-600">
                  시간 알림 / 외부감사 D-N 등
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 다음 단계 안내 */}
        <Card>
          <CardHeader>
            <CardTitle>다음 단계</CardTitle>
            <CardDescription>
              docs/design/ 의 5개 페이지 설계 문서를 따라 구현 진행
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-slate-700">
            <p>1. 메인 대시보드 (KPI · 알람 큐 · 릴리즈 승인 큐)</p>
            <p>2. 차량 상세 (13개 체크리스트)</p>
            <p>3. 검증 완료 재고 풀</p>
            <p>4. 컨테이너 관리</p>
            <p>5. 차량 매집 등록</p>
          </CardContent>
        </Card>

        <div className="flex gap-2">
          <Button>Primary 버튼</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
        </div>
      </div>
    </main>
  );
}
