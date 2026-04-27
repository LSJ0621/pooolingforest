# 스마트 중고차 수출 ERP — Project Memory

> 이 문서는 Claude Code가 매 세션마다 자동 로드하는 프로젝트 컨텍스트입니다.
> 작업 시작 전 반드시 읽고, 본 규칙을 따라 코드·커밋을 작성합니다.

---

## 1. 프로젝트 개요

풀링포레스트 2차 사전과제 — **(주)케이오토글로벌**(가상)의 중고차 수출 ERP.
영업 총괄(빠른 선적)과 회계 팀장(세무·법적 리스크 방어) 사이 갈등을 **시스템 자동 채점 + 회계 릴리즈 승인** 구조로 해결합니다.

**구현 범위**: 매집부터 **"선적 릴리즈 승인"** 까지. 선적 이후(B/L·잔금 입금·영세율 신고)는 본 과제 범위 밖입니다.

**평가 핵심**: 회계 팀장 페르소나로 설계한 관리자 대시보드의 UI/UX 완성도.

---

## 2. 참조 문서 (READ FIRST)

모든 작업은 다음 문서를 기반으로 진행합니다. 특정 페이지·기능 구현 시 해당 문서를 먼저 열어 확인하세요.

| 문서 | 내용 |
|---|---|
| [docs/requirements.md](docs/requirements.md) | 과제 원문 — 평가 기준·제출 요구사항 |
| [docs/research.md](docs/research.md) | 도메인 리서치 — 매입 유형·VIN·압류·외부감사 |
| [docs/business-logic.md](docs/business-logic.md) | 비즈니스 로직 4개 룰 + 13개 체크리스트 + 3분류 |
| [docs/design/00-overview.md](docs/design/00-overview.md) | 사이트맵·페이지 분리 원칙·사용자 흐름 |
| [docs/design/00-design-system.md](docs/design/00-design-system.md) | 색상·타이포·컴포넌트 매핑·모션 |
| [docs/design/01-main-dashboard.md](docs/design/01-main-dashboard.md) | 메인 대시보드 |
| [docs/design/02-vehicle-detail.md](docs/design/02-vehicle-detail.md) | 차량 상세 (13개 체크리스트) |
| [docs/design/03-stock-pool.md](docs/design/03-stock-pool.md) | 검증 완료 재고 풀 |
| [docs/design/04-container.md](docs/design/04-container.md) | 컨테이너 관리 |
| [docs/design/05-vehicle-register.md](docs/design/05-vehicle-register.md) | 차량 매집 등록 |

---

## 3. 기술 스택

- **Next.js 15.5** (App Router, Turbopack)
- **React 19.1**
- **TypeScript 5.x** (strict)
- **Tailwind CSS 4**
- **shadcn/ui** (Base UI 기반)
- **폰트**: Pretendard Variable (한국어/숫자), Geist Mono (VIN·번호)
- **폼**: react-hook-form + zod
- **테이블**: @tanstack/react-table
- **토스트**: sonner
- **아이콘**: lucide-react
- **Mock 데이터** (실제 API·DB 연동 없음)

---

## 4. 개발 명령

| 명령 | 설명 |
|---|---|
| `pnpm dev` | 개발 서버. 포트는 `.env.local`의 `PORT` 사용 (기본 4000) |
| `pnpm build` | 프로덕션 빌드 |
| `pnpm start` | 프로덕션 서버 |
| `pnpm lint` | ESLint |

**최초 셋업**: `cp .env.example .env.local` 후 `pnpm install`.

---

## 5. 폴더 구조 & 책임 분리

```
src/
├── app/                          # Next.js 라우트
│   ├── layout.tsx                # 한국어 + Provider 셸
│   ├── page.tsx                  # 01 메인 대시보드
│   ├── vehicles/
│   │   ├── new/page.tsx          # 05 매집 등록
│   │   └── [vin]/page.tsx        # 02 차량 상세
│   ├── stock-pool/page.tsx       # 03 재고 풀
│   ├── containers/
│   │   ├── page.tsx              # 04 컨테이너 목록
│   │   └── [id]/page.tsx         # 04 컨테이너 상세
│   └── api/                      # Mock API (필요 시)
├── components/
│   ├── ui/                       # shadcn — 직접 수정 X
│   ├── layout/                   # Header, Sidebar (전 페이지 공통)
│   ├── vehicle/                  # VehicleCard, VehicleStatusBadge 등
│   ├── checklist/                # ChecklistItem, ChecklistPanel
│   ├── kpi/                      # KpiCard
│   ├── alarm/                    # AlarmQueue, AlarmItem
│   └── container/                # ContainerWidget, ContainerCard
├── lib/
│   ├── utils.ts                  # cn(), 포맷터
│   ├── vin.ts                    # VIN 체크디지트 검증
│   ├── checklist.ts              # 13개 체크리스트 채점 로직
│   ├── vat-loss.ts               # 부가세 손실 계산
│   └── mock/                     # Mock 데이터 typed export
└── types/
    └── index.ts                  # Vehicle, Container, Alarm 등 도메인 타입
```

---

## 6. 컴포넌트 작성 원칙

- **Single Responsibility**: 한 컴포넌트 = 한 책임. 100줄 넘으면 분리 고민.
- **Server Component 기본**: `'use client'`는 인터랙션·React 훅·브라우저 API가 필요할 때만 명시.
- **Props로 데이터 받기**: 컴포넌트 내부에서 직접 fetch 금지. 데이터 fetch는 Server Component(페이지 또는 layout)에서.
- **shadcn/ui 직접 수정 X**: 필요 변형은 **wrapper 컴포넌트**로 작성. 예: `VehicleStatusBadge`가 내부에서 shadcn `Badge` 사용.
- **도메인별 디렉토리**: 차량 관련은 `components/vehicle/`, 컨테이너 관련은 `components/container/`.
- **파일명 = 컴포넌트명**: `KpiCard.tsx`에 `KpiCard` 단일 default 또는 named export.
- **재사용 우선**: 같은 패턴이 두 번 나오면 컴포넌트로 추출.

---

## 7. 네이밍 규칙

- 변수·함수·훅: camelCase
- 컴포넌트·타입·인터페이스: PascalCase
- 상수: UPPER_SNAKE_CASE
- 컴포넌트 파일명: PascalCase.tsx (예: `KpiCard.tsx`)
- 유틸 파일명: camelCase.ts (예: `vinValidator.ts`)
- 주석: 한국어
- Boolean 변수·prop: `is`/`has`/`should` 접두사 (예: `isLoading`, `hasError`)

---

## 8. 디자인 시스템 사용

- **신호등 색상 토큰 일관**: 🟢 검증완료(green-600) / 🟡 주의(yellow-600) / 🔴 차단(red-600) / 🔵 정보(sky-600). 모든 페이지 동일.
- **색상 단독 정보 금지**: 반드시 **아이콘 + 라벨**을 동반. 색맹 사용자도 인식 가능해야 함.
- **인라인 hex 색상 금지**: Tailwind 토큰 또는 CSS 변수만 사용. `bg-[#FF0000]` 같은 임의 값 금지.
- **데스크톱 환경 우선**: 1440px 기준 설계. 1024px 이하 태블릿은 단순화 대응.
- **이모지를 UI 아이콘으로 사용 X**: 시각적 의미 전달은 Lucide 아이콘만 사용. 텍스트 강조용 이모지(🟢 등)는 콘텐츠 차원에서만.
- **숫자 포맷**: tabular-nums 적용 (자릿수 정렬). 통화는 `₩1,100만` 또는 `1,100만 원` 한글 단위.
- **VIN·번호**: `font-mono` (Geist Mono) 적용.

---

## 9. 데이터 페칭

- **Mock 데이터** 는 `lib/mock/*.ts`에 typed export.
- **Server Component**에서 직접 import해서 사용 (`fetch` 호출 흉내 X).
- 인터랙티브 데이터는 부모 Server Component에서 받아 props로 Client Component에 전달.
- 필요 시 `app/api/*/route.ts`로 API 라우트를 만들어 Mock 응답 서빙.
- 본 과제는 실제 외부 API(자동차365·카히스토리 등) 연동을 **하지 않습니다.**

---

## 10. TypeScript 규칙

- `any` 금지. 정말 필요하면 `unknown` 후 narrowing.
- 도메인 타입은 `types/index.ts` 단일 출처. 새 엔티티 추가 시 여기에 정의.
- Zod 스키마와 TypeScript 타입을 함께 정의: `type Foo = z.infer<typeof fooSchema>`
- 컴포넌트 props는 `type FooProps = { ... }` 또는 `interface`. 일관 유지.
- 외부 라이브러리 타입은 가능하면 그대로 import (재정의 X).

---

## 11. 금지 사항 (Anti-patterns)

- ❌ `components/ui/*` (shadcn) 직접 수정
- ❌ 색상만으로 의미 전달 (아이콘·라벨 동반 없이)
- ❌ 이모지를 UI 아이콘으로 사용 (Lucide만 사용)
- ❌ 인라인 hex 색상 (`bg-[#0F172A]` 같은 임의 값)
- ❌ `any` 타입
- ❌ Client Component 안에서 직접 fetch (Server Component 또는 라우트에서)
- ❌ 100줄 넘는 페이지·컴포넌트를 그대로 두기 (분리 고민)
- ❌ 같은 UI 패턴을 2회 이상 복사 (컴포넌트 추출)

---

## 12. 커밋 규칙

- **한국어 메시지**, 작업 단위로 **작은 커밋**.
- 사용자가 명시적으로 지시할 때만 커밋 (`커밋해`·`커밋하자` 등).
- 메시지 형태: `<영역>: <한 줄 요약>` + 빈 줄 + 상세 불릿(선택).
- 예시:
  - `차량 상세: 13개 체크리스트 패널 컴포넌트 추가`
  - `대시보드: KPI 4종 카드 + 좌측 보더 색상 적용`
  - `로직: VIN 체크디지트 검증 함수 + 테스트 케이스`

---

## 13. 작업 시 매번 확인할 체크리스트

- [ ] 이 작업과 관련된 design 문서를 읽었는가?
- [ ] 신호등 색상이 일관되게 쓰였는가?
- [ ] 색상 외에 아이콘·라벨이 동반되는가?
- [ ] 컴포넌트 책임이 단일한가? 100줄 넘지 않는가?
- [ ] Server / Client 컴포넌트 구분이 명확한가?
- [ ] 도메인 타입이 `types/`에 정의되어 있는가?
- [ ] `any`가 들어가지 않았는가?
