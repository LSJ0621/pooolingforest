/**
 * Mock 데이터 단일 진입점
 *
 * Server Component·페이지에서 `@/lib/mock` 으로 import.
 */

export { mockVehicles, findMockVehicle } from "./vehicles";
export { mockAlarms, sortAlarms, alarmCounts } from "./alarms";
export { mockSalesUrgentRequests, sortSalesRequests } from "./sales-requests";
export { mockMyWork, mockKpiTrend, mockBlockTrend } from "./dashboard-metrics";
export { getVinLookup } from "./vin-lookups";
export { createVehicle } from "./factory";
