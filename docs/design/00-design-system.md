# 디자인 시스템 (Design System)

> 모든 페이지가 공유하는 색상·타이포·간격·컴포넌트·모션 규칙.
> 회계 팀장이 안심하고, 데이터를 빠르게 스캔할 수 있는 **B2B 엔터프라이즈 대시보드** 톤.

---

## 1. 디자인 원칙 5가지

| # | 원칙 | 의미 |
|---|---|---|
| 1 | **데이터 우선 (Data-First)** | 장식 < 정보. 한 화면에 더 많은 정보를 스캔 가능하게 |
| 2 | **신호등 일관성 (Traffic Light Consistency)** | 🟢 검증완료 / 🟡 주의필요 / 🔴 차단 — 색·아이콘·라벨 모든 페이지 동일 |
| 3 | **숫자 신뢰감 (Numeric Trust)** | tabular-nums, 자릿수 정렬, 명확한 포맷 (₩, 천 단위 콤마) |
| 4 | **단 하나의 주요 행동 (One Primary CTA)** | 페이지마다 메인 액션 1개 — 시각적 위계 명확 |
| 5 | **회복 가능성 (Recoverability)** | 차단·오류엔 반드시 사유 + 다음 액션 제시 |

---

## 2. 색상 시스템

### 2.1 기본 (Light 모드, B2B Service 톤 기반)

| 역할 | Hex | Tailwind 토큰 | 용도 |
|---|---|---|---|
| `--background` | `#F8FAFC` | `bg-slate-50` | 페이지 배경 |
| `--foreground` | `#020617` | `text-slate-950` | 본문 텍스트 |
| `--card` | `#FFFFFF` | `bg-white` | 카드/컨테이너 |
| `--card-foreground` | `#020617` | `text-slate-950` | 카드 안 텍스트 |
| `--primary` | `#0F172A` | `bg-slate-900` | 주요 텍스트·버튼 |
| `--primary-foreground` | `#FFFFFF` | `text-white` | Primary 위 텍스트 |
| `--accent` | `#0369A1` | `bg-sky-700` | CTA 버튼 (선적 릴리즈 승인 등) |
| `--accent-foreground` | `#FFFFFF` | `text-white` | Accent 위 텍스트 |
| `--muted` | `#E8ECF1` | `bg-slate-100` | 보조 배경 (테이블 헤더 등) |
| `--muted-foreground` | `#64748B` | `text-slate-500` | 라벨·캡션 |
| `--border` | `#E2E8F0` | `border-slate-200` | 모든 경계선 |
| `--ring` | `#0F172A` | `ring-slate-900` | 포커스 링 |

### 2.2 신호등 색상 (3분류 — 전 페이지 일관)

| 상태 | Color | Tailwind | 사용 위치 |
|---|---|---|---|
| 🟢 **검증 완료** | `#16A34A` (Green 600) | `bg-green-600 / text-green-700` | KPI·뱃지·체크리스트 ✓ |
| 🟢 검증 완료 (배경) | `#DCFCE7` (Green 100) | `bg-green-100` | 알람 배경·뱃지 배경 |
| 🟡 **주의 필요** | `#CA8A04` (Yellow 600) | `bg-yellow-600 / text-yellow-700` | KPI·뱃지·체크리스트 △ |
| 🟡 주의 필요 (배경) | `#FEF9C3` (Yellow 100) | `bg-yellow-100` | 배경 |
| 🔴 **차단** | `#DC2626` (Red 600) | `bg-red-600 / text-red-700` | KPI·뱃지·체크리스트 ✕ |
| 🔴 차단 (배경) | `#FEE2E2` (Red 100) | `bg-red-100` | 배경 |
| 🔵 **정보** | `#0284C7` (Sky 600) | `bg-sky-600 / text-sky-700` | 시간 알림·정보 알람 |

### 2.3 텍스트 위계 색상

| 위계 | Hex | Tailwind | 용도 |
|---|---|---|---|
| 가장 중요 | `#020617` | `text-slate-950` | 제목·KPI 숫자 |
| 본문 | `#0F172A` | `text-slate-900` | 일반 텍스트 |
| 보조 | `#475569` | `text-slate-600` | 보조 정보 |
| 라벨 | `#64748B` | `text-slate-500` | 컬럼명·캡션 |
| 비활성 | `#94A3B8` | `text-slate-400` | Disabled |

### 2.4 색상 사용 규칙 (Anti-pattern)

- ❌ 색상만으로 의미 전달 금지 → **반드시 아이콘 + 라벨 동반**
- ❌ 임의의 hex값 (예: `#FF0000`) 사용 금지 → 토큰만 사용
- ❌ 회색 위 회색 (gray-on-gray) 금지 → 대비 4.5:1 이상

---

## 3. 타이포그래피

### 3.1 폰트 패밀리

```css
/* 한국어 + 영문/숫자 모두 잘 보이는 조합 */
font-family:
  'Pretendard Variable', 'Pretendard',
  -apple-system, 'system-ui',
  sans-serif;

/* 숫자·코드 (tabular) */
font-feature-settings: 'tnum';
```

> **Pretendard** = 한국어 친화 + Inter 호환. 데이터 테이블의 자릿수 정렬에 필수인 `font-feature-settings: 'tnum'` 지원.

### 3.2 타입 스케일

| 역할 | Size | Weight | Line-height | 용도 |
|---|---|---|---|---|
| `display` | 36px | 700 | 1.1 | KPI 큰 숫자 (차단 차량 N대) |
| `h1` | 28px | 700 | 1.2 | 페이지 제목 |
| `h2` | 22px | 600 | 1.3 | 섹션 제목 |
| `h3` | 18px | 600 | 1.4 | 카드 제목 |
| `body` | 14px | 400 | 1.5 | 본문 (대시보드 기본) |
| `body-large` | 16px | 400 | 1.5 | 폼 입력 등 (가독성 강화) |
| `small` | 13px | 400 | 1.4 | 테이블 셀 |
| `label` | 12px | 500 | 1.3 | 컬럼명·태그 |
| `mono` | 13px | 500 | 1.4 | VIN·번호 (Monospace) |

> **데이터 밀도** 위해 **본문 14px**(웹 ERP 표준). 폼 입력은 16px (가독성 강화).

### 3.3 숫자 표기 규칙

```css
.numeric { font-variant-numeric: tabular-nums; }
```

| 케이스 | 포맷 |
|---|---|
| 통화 (KRW) | `₩1,100만` 또는 `1,100만 원` (1만 단위 한글) |
| 통화 (USD) | `$12,000` |
| 큰 금액 | `₩2.98억` (억 단위) |
| 차량 수 | `35대` |
| 비율 | `+45%` (부호 포함) |
| 날짜 | `2026.04.27` (점 구분) |
| VIN | `KMHD941ABFU123456` (Monospace) |

---

## 4. 간격 (Spacing)

### 4.1 4/8 시스템

```
4px  8px  12px  16px  24px  32px  48px  64px
```

| 토큰 | Tailwind | 용도 |
|---|---|---|
| `space-1` (4) | `gap-1 / p-1` | 아이콘-텍스트 간격 |
| `space-2` (8) | `gap-2` | 컴팩트 그리드 |
| `space-3` (12) | `gap-3` | 카드 내부 패딩 |
| `space-4` (16) | `gap-4` | 카드 간 간격, 일반 폼 |
| `space-6` (24) | `gap-6` | 섹션 사이 |
| `space-8` (32) | `gap-8` | 페이지 큰 섹션 |
| `space-12` (48) | `gap-12` | 페이지 위·아래 |

### 4.2 반응형 우선순위

본 ERP는 **웹 데스크톱 우선** 입니다. 모바일은 과제 범위 밖이며, 다음 우선순위로 구현합니다.

| 환경 | 너비 | 디자인 원칙 |
|---|---|---|
| **데스크톱** | 1440px+ | 메인 타깃. 모든 페이지 최적화 |
| **랩톱** | 1024-1440px | 동일 레이아웃, 약간 좁게 |
| **태블릿** | 768-1024px | 보조. 사이드바 collapse, 일부 그리드 단순화 |
| **모바일** | ≤768px | 본 과제 범위 밖. 최소 가독성만 보장 (기본 단일 컬럼) |

### 4.3 레이아웃 구조

```
┌─────────────────────────────────────────────┐
│ Header  56px                                │
├──────┬──────────────────────────────────────┤
│      │  Page Padding 24px                   │
│ Side │  ┌────────────────────────────────┐  │
│ 240px│  │  Card Padding 16-20px          │  │
│      │  │                                │  │
│      │  │  Row Height 36-44px            │  │
│      │  │                                │  │
│      │  └────────────────────────────────┘  │
└──────┴──────────────────────────────────────┘
```

| 영역 | 크기 |
|---|---|
| **Top Header** | 56px |
| **Sidebar** (데스크톱) | 240px (collapsed: 64px) |
| **Container max-width** | 1440px (대시보드는 1600px까지 허용) |
| **Page Padding** | 24px (데스크톱) / 16px (모바일) |
| **Card Padding** | 16-20px |
| **Table Row Height** | 36px (compact) / 44px (touch) |

---

## 5. 컴포넌트 (shadcn/ui 매핑)

본 프로젝트는 [shadcn/ui](https://ui.shadcn.com/)를 기반으로 합니다.

### 5.1 핵심 컴포넌트 매핑

| 용도 | shadcn/ui 컴포넌트 | 사용 위치 |
|---|---|---|
| KPI 카드 | `Card` + `CardHeader` + `CardContent` | 대시보드 상단 |
| 상태 뱃지 | `Badge` (variant: success/warning/destructive) | 모든 페이지 |
| 알람 큐 | `ScrollArea` + 커스텀 `AlarmItem` | 대시보드 |
| 승인 큐 | `Table` + 액션 버튼 | 대시보드 |
| 데이터 테이블 | `Table` + `TanStack Table` | 재고 풀, 매칭 그리드 |
| 차량 카드 | `Card` + `Badge` | 재고 풀, 컨테이너 |
| 체크리스트 | 커스텀 `ChecklistItem` (Lucide CheckCircle/AlertTriangle/XCircle) | 차량 상세 |
| 폼 입력 | `Form` + `Input` + `Select` (with `react-hook-form` + `zod`) | 매집 등록 |
| 다이얼로그 (확인) | `AlertDialog` | 릴리즈 승인 등 |
| 사이드 시트 | `Sheet` | 차단 사유 보기 |
| 토스트 | `Sonner` (또는 `Toast`) | 액션 성공 알림 |
| 프로그레스 | `Progress` | 매집 등록 단계, 컨테이너 준비율 |
| 탭 | `Tabs` | 차량 상세 (체크리스트/첨부/매칭) |
| 드롭다운 | `DropdownMenu` | 헤더 알림 벨, 사용자 메뉴 |
| 호버카드 | `HoverCard` | 차량 카드 빠른 보기 |
| 다이얼로그 (큰) | `Dialog` | 사진 라이트박스, 보완 요청 |
| 컴보박스 | `Command` + `Popover` | 차종/모델 검색 |

### 5.2 색상 변형 — Badge 예시

```tsx
// shadcn/ui Badge variants 확장
<Badge variant="success">🟢 검증 완료</Badge>   // green-100 bg, green-700 text
<Badge variant="warning">🟡 주의 필요</Badge>   // yellow-100 bg, yellow-700 text
<Badge variant="destructive">🔴 차단</Badge>    // red-100 bg, red-700 text
<Badge variant="info">🔵 정보</Badge>           // sky-100 bg, sky-700 text
```

### 5.3 버튼 위계

| 위계 | 스타일 | 사용 |
|---|---|---|
| Primary | `bg-sky-700 text-white` | 페이지 메인 액션 (릴리즈 승인, 컨테이너 편성) |
| Secondary | `bg-slate-900 text-white` | 보조 액션 |
| Outline | `border bg-white` | 부가 액션 (보완 요청, 상세 보기) |
| Ghost | `bg-transparent hover:bg-slate-100` | 텍스트성 액션 (취소, 닫기) |
| Destructive | `bg-red-600 text-white` | 파괴적 액션 (보류, 거부) — 거의 없음 |

### 5.4 Card 변형

| 변형 | 시각적 | 사용 |
|---|---|---|
| Default | 흰 배경 + `border-slate-200` | 일반 카드 |
| Elevated | 흰 배경 + `shadow-sm` | KPI, 컨테이너 위젯 |
| Highlighted | 좌측 4px 색상 보더 (상태별) | 알람 아이템 |
| Selected | 파란 보더 + `bg-sky-50` | 선택된 차량 카드 |

---

## 6. 아이콘

**라이브러리**: [Lucide React](https://lucide.dev) (shadcn/ui 표준)

### 6.1 의미별 아이콘

| 의미 | Lucide 이름 | 색상 |
|---|---|---|
| 검증 완료 | `CheckCircle2` | green-600 |
| 주의 필요 | `AlertTriangle` | yellow-600 |
| 차단 | `XCircle` | red-600 |
| 정보 | `Info` | sky-600 |
| VIN | `Hash` | slate-500 |
| 차량 | `Car` | slate-700 |
| 컨테이너 | `Container` 또는 `Package2` | slate-700 |
| 회계 | `Wallet` 또는 `Calculator` | slate-700 |
| 영업 | `TrendingUp` | slate-700 |
| 보완 요청 | `MessageSquare` | sky-600 |
| 첨부 (사진) | `Camera` 또는 `Image` | slate-500 |
| 첨부 (문서) | `FileText` | slate-500 |
| 검색 | `Search` | slate-400 |
| 필터 | `Filter` | slate-500 |

### 6.2 아이콘 사이즈

| 토큰 | 크기 | 사용 |
|---|---|---|
| `icon-xs` | 12px | 인라인 텍스트 동반 |
| `icon-sm` | 16px | 버튼·뱃지 |
| `icon-md` | 20px | 카드·헤더 |
| `icon-lg` | 24px | KPI 카드 |
| `icon-xl` | 32px | 빈 상태(empty state) |

> ❌ **이모지를 아이콘으로 사용 금지** — 모든 시각 요소는 SVG (Lucide).
> ⚠️ 본 문서·텍스트 표기 시 🟢🟡🔴 같은 이모지는 가독성 위해 허용. UI 구현은 Lucide.

---

## 7. 모션 (Animation)

### 7.1 듀레이션 토큰

| 토큰 | 시간 | 용도 |
|---|---|---|
| `motion-fast` | 100ms | 호버, 포커스 |
| `motion-base` | 200ms | 일반 트랜지션 |
| `motion-slow` | 300ms | 모달·시트 진입 |
| `motion-very-slow` | 500ms | 페이지 전환 (지양) |

### 7.2 이징 (Easing)

```css
--ease-out: cubic-bezier(0.16, 1, 0.3, 1);     /* 진입 */
--ease-in: cubic-bezier(0.7, 0, 0.84, 0);      /* 퇴장 */
--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1); /* 양방향 */
```

### 7.3 모션 사용 규칙

| 인터랙션 | 모션 |
|---|---|
| 버튼 호버 | `bg` 색상 100ms ease-out |
| 카드 호버 | `shadow` 200ms ease-out |
| 모달 열기 | scale 0.95 → 1 + opacity 0 → 1, 200ms ease-out |
| 시트 슬라이드 | translate-x 100% → 0, 300ms ease-out |
| KPI 숫자 카운트업 | 800ms (페이지 첫 진입에만) |
| 토스트 진입 | translate-y + opacity, 200ms |
| 리스트 아이템 등장 | stagger 30ms × N |
| `prefers-reduced-motion` | 모든 모션 즉시 적용 (no animation) |

### 7.4 금지 패턴

- ❌ 500ms 이상 모션 (사용자 답답함)
- ❌ `width`/`height` 애니메이션 (`transform`/`opacity`만)
- ❌ 장식용 모션 (의미 없는 회전·반짝임)

---

## 8. 레이아웃 그리드

### 8.1 12 컬럼 그리드

```
┌──┬──┬──┬──┬──┬──┬──┬──┬──┬──┬──┬──┐
│ 1│ 2│ 3│ 4│ 5│ 6│ 7│ 8│ 9│10│11│12│   gap: 16px
└──┴──┴──┴──┴──┴──┴──┴──┴──┴──┴──┴──┘
```

- **데스크톱**: 12 컬럼, gap 16px
- **태블릿**: 8 컬럼, gap 16px
- **모바일**: 4 컬럼, gap 12px

### 8.2 KPI 카드 배치 패턴

| 화면 | 배치 |
|---|---|
| 데스크톱 (≥1280px) | 4개 가로 (각 3 컬럼) |
| 랩톱 (1024-1280px) | 4개 가로 (각 3 컬럼) |
| 태블릿 | 2×2 그리드 |
| 모바일 | 2×2 또는 4개 세로 |

---

## 9. 접근성 (A11y)

| 항목 | 기준 |
|---|---|
| 색 대비 | 본문 4.5:1 / 큰 텍스트 3:1 |
| 키보드 네비 | Tab 순서 = 시각 순서 |
| 포커스 링 | `ring-2 ring-slate-900 ring-offset-2` (2px+) |
| 색상 단독 정보 금지 | 반드시 아이콘 + 라벨 동반 |
| 라벨 | 모든 입력에 `<label>` 또는 `aria-label` |
| 라이브 영역 | 토스트는 `aria-live="polite"` |
| 폼 에러 | 필드 바로 아래, `role="alert"` |

---

## 10. 데이터 표시 패턴

### 10.1 빈 상태 (Empty State)

```
┌────────────────────────────────────┐
│      📂 (Lucide Inbox icon)         │
│                                    │
│      차단된 차량이 없습니다        │
│      모든 차량이 정상입니다.        │
│                                    │
│      [차량 등록하기]                │
└────────────────────────────────────┘
```

### 10.2 로딩 상태

- 데이터 로딩: **Skeleton** (shadcn/ui) — 카드·테이블 모양 그대로 회색 펄스
- 액션 진행: 버튼에 `Loader2` 아이콘 회전 + disabled

### 10.3 에러 상태

- 데이터 불러오기 실패: 카드 안에 "데이터 불러오기 실패 [재시도]"
- 폼 제출 실패: 인라인 에러 메시지 + 재시도 버튼

---

## 11. 마이크로 인터랙션 디테일

| 디테일 | 효과 |
|---|---|
| 카드 호버 | `shadow-sm` → `shadow-md` (200ms) |
| 버튼 클릭 | scale 0.98 (100ms) |
| 체크박스 체크 | 체크마크 등장 stroke 애니메이션 |
| 알람 신규 도착 | 좌측 색상 바 펄스 1회 + 토스트 |
| KPI 숫자 변경 | 카운트업 800ms (페이지 첫 로드만) |
| 폼 필드 포커스 | 보더 색상 200ms + 라벨 스케일 |

---

## 12. 다크 모드

> **본 과제 범위 밖** — 라이트 모드만 구현. 단, 토큰 기반 설계라 추후 다크 토큰 추가 가능.

---

## 13. 문서 버전

| 버전 | 일자 | 변경 |
|---|---|---|
| 0.1 | 2026.04.27 | 초안 작성 |
