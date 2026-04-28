/**
 * 도메인 타입 단일 출처 (Single Source of Truth)
 *
 * 새 엔티티·enum 추가 시 영역별 파일에 정의하고 여기서 re-export.
 * 컴포넌트·Mock·로직은 모두 `@/types` 에서 import.
 */

export * from "./common";
export * from "./checklist";
export * from "./vehicle";
export * from "./vehicle-bucket";
export * from "./alarm";
export * from "./sales-request";
export * from "./dashboard-metrics";
export * from "./vin-lookup";
