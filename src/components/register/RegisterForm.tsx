"use client";

import { useEffect, useState, useMemo } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { ZodTypeAny } from "zod";
import { ArrowLeft, ArrowRight, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { toast } from "sonner";
import {
  DEFAULT_VALUES,
  fullSchema,
  step1Schema,
  step2Schema,
  step3Schema,
  step4Schema,
  step5Schema,
  type VehicleRegisterFormValues,
} from "@/lib/forms/vehicle-register-schema";
import { Step1VehicleBasic } from "./Step1VehicleBasic";
import { Step2Purchase } from "./Step2Purchase";
import { Step3PurchaseDocs } from "./Step3PurchaseDocs";
import { Step4AdditionalDocs } from "./Step4AdditionalDocs";
import { Step5Photos } from "./Step5Photos";
import { Step6Review } from "./Step6Review";
import { StepSidebar, type StepInfo } from "./StepSidebar";
import { SubmitConfirmDialog } from "./SubmitConfirmDialog";
import { formatKrw } from "@/lib/format";

const STORAGE_KEY = "pf:vehicle-register-draft";

const STEPS: { num: number; title: string; schema?: ZodTypeAny }[] = [
  { num: 1, title: "차량 기본 정보", schema: step1Schema },
  { num: 2, title: "매도인·매입 정보", schema: step2Schema },
  { num: 3, title: "매입 증빙 5종", schema: step3Schema },
  { num: 4, title: "추가 증빙 + 의심 신호", schema: step4Schema },
  { num: 5, title: "차량 사진 6장", schema: step5Schema },
  { num: 6, title: "검토 및 제출" },
];

export function RegisterForm() {
  const [step, setStep] = useState(1);
  const [completed, setCompleted] = useState<Set<number>>(new Set());
  const [submitOpen, setSubmitOpen] = useState(false);
  const [autoSaved, setAutoSaved] = useState<string>("");

  const methods = useForm<VehicleRegisterFormValues>({
    defaultValues: DEFAULT_VALUES as never,
    resolver: zodResolver(fullSchema),
    mode: "onBlur",
  });

  // 초기 localStorage 복원
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        methods.reset(parsed.values);
        if (Array.isArray(parsed.completed)) {
          setCompleted(new Set(parsed.completed));
        }
        if (typeof parsed.step === "number") setStep(parsed.step);
      }
    } catch {
      // ignore
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 자동 저장 (debounce)
  const watched = methods.watch();
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            values: watched,
            completed: [...completed],
            step,
          }),
        );
        const now = new Date();
        setAutoSaved(
          `자동 저장됨 (${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")})`,
        );
      } catch {
        // ignore
      }
    }, 800);
    return () => clearTimeout(t);
  }, [watched, completed, step]);

  // 사이드바 미리보기
  const stepInfos = useMemo<StepInfo[]>(() => {
    const v = watched;
    return STEPS.map((s) => ({
      num: s.num,
      title: s.title,
      preview:
        s.num === 1 && v.model
          ? `${v.model} · ${v.year ?? "—"}`
          : s.num === 2 && v.vendorName
            ? `${v.vendorName} · ${v.price ? formatKrw(v.price) : "—"}`
            : undefined,
    }));
  }, [watched]);

  const handleNext = async () => {
    const current = STEPS.find((s) => s.num === step);
    if (current?.schema) {
      const result = current.schema.safeParse(watched);
      if (!result.success) {
        toast.error("필수 항목을 확인해 주세요.");
        // 오류 필드 강제 표시
        await methods.trigger();
        return;
      }
    }
    setCompleted((prev) => new Set([...prev, step]));
    setStep((s) => Math.min(s + 1, STEPS.length));
  };

  const handlePrev = () => setStep((s) => Math.max(1, s - 1));

  const handleSubmit = async () => {
    const result = fullSchema.safeParse(watched);
    if (!result.success) {
      toast.error("입력 내용에 오류가 있습니다. 검토 단계에서 [수정]으로 이동하세요.");
      return;
    }
    setSubmitOpen(true);
  };

  return (
    <FormProvider {...methods}>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[18rem_1fr]">
        <StepSidebar
          steps={stepInfos}
          current={step}
          completed={completed}
          onJump={(s) => setStep(s)}
          autoSavedAt={autoSaved}
        />

        <div className="space-y-4">
          <Card>
            <CardHeader className="border-b px-5 py-3">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Step {step} of {STEPS.length}
              </p>
              <h2 className="text-lg font-semibold text-slate-950">
                {STEPS[step - 1].title}
              </h2>
            </CardHeader>
            <CardContent className="px-5 py-5">
              {step === 1 && <Step1VehicleBasic />}
              {step === 2 && <Step2Purchase />}
              {step === 3 && <Step3PurchaseDocs />}
              {step === 4 && <Step4AdditionalDocs />}
              {step === 5 && <Step5Photos />}
              {step === 6 && <Step6Review onJump={setStep} />}
            </CardContent>
          </Card>

          <div className="flex items-center justify-between">
            <Button
              type="button"
              variant="outline"
              onClick={handlePrev}
              disabled={step === 1}
            >
              <ArrowLeft size={14} aria-hidden />
              이전
            </Button>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => toast.success("임시 저장됨. 7일간 보관.")}
              >
                <Save size={14} aria-hidden />
                임시 저장
              </Button>
              {step < STEPS.length ? (
                <Button
                  type="button"
                  onClick={handleNext}
                  className="bg-sky-700 text-white hover:bg-sky-800"
                >
                  다음
                  <ArrowRight size={14} aria-hidden />
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={handleSubmit}
                  className="bg-sky-700 text-white hover:bg-sky-800"
                >
                  ✅ 매집 등록 제출
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      <SubmitConfirmDialog
        values={watched}
        open={submitOpen}
        onOpenChange={setSubmitOpen}
      />
    </FormProvider>
  );
}
