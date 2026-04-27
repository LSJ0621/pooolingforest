import { RegisterForm } from "@/components/register/RegisterForm";

/**
 * 차량 매집 등록 페이지.
 * docs/design/05-vehicle-register.md 참고.
 *
 * 6단계 폼 (VIN → 매도인 → 매입증빙 → 의심신호 → 사진 → 검토).
 * react-hook-form + zod, localStorage 자동 저장.
 */
export default function VehicleRegisterPage() {
  return (
    <div className="px-8 py-6">
      <div className="mx-auto max-w-6xl space-y-5">
        <header>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">
            차량 매집 등록
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            매도인이 협조적인 매집 시점에 모든 증빙을 확보하세요. 자동 저장
            지원.
          </p>
        </header>

        <RegisterForm />
      </div>
    </div>
  );
}
