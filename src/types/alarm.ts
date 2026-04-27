/**
 * 알람 도메인 타입
 *
 * 룰 4 회계 대시보드의 알람 큐 + 메인 페이지 헤더 알림 벨에서 사용.
 * docs/design/01-main-dashboard.md §② 알람 큐 참고.
 */

import type { AlarmLevel } from "./common";
import type {
  OptionalChecklistId,
  RequiredChecklistId,
} from "./checklist";

/**
 * 알람의 발생 원인.
 * - 체크리스트 항목에서 발생 (가장 흔함)
 * - 시간 기반 (수출신고 D-N, 외부감사 D-N 등)
 * - 시스템 알림 (한도 임박, 권한 정지 등)
 * - 영업팀 긴급요청 (회계의 빠른 처리·재확인 요청)
 *   → 대시보드의 SalesUrgentRequest 와 같은 데이터를 알림 채널로도 노출
 */
export type AlarmSource =
  | { kind: "REQUIRED_CHECKLIST"; itemId: RequiredChecklistId }
  | { kind: "OPTIONAL_CHECKLIST"; itemId: OptionalChecklistId }
  | { kind: "TIME"; reason: "EXPORT_DECLARATION_DEADLINE" | "AUDIT_DUE" }
  | { kind: "SYSTEM"; reason: "DEDUCTION_LIMIT" | "USER_FROZEN" }
  | {
      kind: "SALES_REQUEST";
      /** 원본 SalesUrgentRequest.id */
      requestId: string;
      /** 요청한 영업 담당자 이름 */
      requesterName: string;
      /** 영업 담당자 소속 팀 */
      requesterTeam: string;
      /** 관련 체크리스트 항목 라벨 (예: "필수 ④ 압류 미해제") */
      relatedIssue?: string;
    };

export type Alarm = {
  /** 알람 ID */
  id: string;
  /** 단계 (URGENT / WARNING / INFO) — UI 색상 결정 */
  level: AlarmLevel;
  /** 대상 차량 VIN — TIME / SYSTEM 알람은 undefined일 수 있음 */
  targetVin?: string;
  /** 한 줄 제목 (한국어) */
  title: string;
  /** 발생 원인 (어느 체크리스트 항목에서 왔는지 등) */
  source: AlarmSource;
  /** 발생 시각 ISO */
  triggeredAt: string;
  /** 해소 시각 ISO — 미해소면 undefined */
  resolvedAt?: string;

  // ─── URGENT 상세 안내 (옵션) ───
  // URGENT 레벨이 "현재 차단(BLOCKED)" 과 "시간 리스크 임박" 둘 다 포함하므로,
  // UI 알람 상세에서 다음 두 필드로 구분해 표시한다.

  /** 현재 상태 (예: "릴리즈 차단 아님 / 시간 리스크 긴급" / "릴리즈 차단됨") */
  currentState?: string;
  /** 필요 조치 (예: "적재 완료 또는 신고 일정 재확인") */
  requiredAction?: string;
};
