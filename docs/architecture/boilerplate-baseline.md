# 아키텍처: 풀스택 보일러플레이트 기준

## 요약

이 저장소는 React 기반 풀스택 웹 개발 보일러플레이트를 만든다. 기본 방향은 Vite, oRPC, Zod, Tailwind v4, shadcn/ui, Base UI를 조합해 계약 우선 개발과 에이전트 친화적 문서화를 함께 유지하는 것이다.

## 목표

- 빠른 React 웹앱 scaffold와 명확한 서버 계약을 함께 제공한다.
- API, 도메인, UI, provider integration 경계를 분리해 여러 배포 환경으로 옮기기 쉽게 한다.
- 에이전트가 기능 단위 문서, step 문서, history 문서를 읽고 결정적으로 작업할 수 있게 한다.
- 라이브러리 버전과 생성 명령은 실제 scaffold 시점에 공식 문서로 다시 확인한다.

## 예정 경계

- 앱: Vite 기반 React 앱
- API 계약: oRPC procedure와 Zod schema
- UI: Tailwind v4, shadcn/ui, Base UI primitive
- 도메인: provider와 framework에 묶이지 않는 순수 TypeScript
- 외부 연동: provider adapter 또는 integration package
- 검증: TypeScript, Vitest, 문서화된 수동 확인

## 권장 패키지 분리

- `packages/contract`: Zod schema와 oRPC 계약
- `packages/sdk`: typed client와 호출 helper
- `packages/ui`: shadcn/ui 기반 React DOM 컴포넌트
- `packages/design-tokens`: Tailwind theme, token, 색상, spacing 기준
- `packages/domain`: 순수 도메인 모델과 비즈니스 규칙
- `packages/integrations/*`: Supabase, Neon, Vercel, Railway, Cloudflare 같은 provider adapter
- `packages/config`: TypeScript, Vite, test, lint, format 공통 preset

## 데이터 흐름

1. React 화면이 사용자 입력을 받는다.
2. form schema 또는 command schema가 Zod로 검증된다.
3. typed client가 oRPC 계약을 통해 서버 procedure를 호출한다.
4. 서버 procedure는 domain service와 integration adapter를 사용한다.
5. 응답은 contract에 정의된 타입으로 UI에 돌아온다.
6. UI는 계약 타입을 기준으로 상태와 표시를 갱신한다.

## 결정된 것

- Bun을 기본 런타임과 패키지 매니저로 사용한다.
- oRPC와 Zod를 contract-first API 기준으로 둔다.
- Tailwind v4와 shadcn/ui를 React DOM UI 기본 경로로 둔다.
- Base UI는 접근성 primitive 또는 커스텀 상호작용의 하위 계층으로 둔다.
- 문서는 `docs/rule`, `docs/workflow`, `docs/architecture`, `docs/feature/{name}`, `docs/feature/{name}/step`, `docs/feature/{name}/history`로 나눈다.

## 결정 필요

- 단일 앱 구조로 시작할지, `apps/web` 중심 workspace로 시작할지 결정해야 한다.
- 서버 runtime을 Vite dev server와 같이 둘지, 별도 Bun server로 둘지 결정해야 한다.
- DB와 auth provider의 첫 adapter를 무엇으로 둘지 결정해야 한다.
- Base UI의 정확한 패키지와 shadcn/ui와의 역할 분담을 scaffold 시점에 확정해야 한다.

## 검증 방법

- 타입 검증: scaffold 후 `bun run typecheck`
- 테스트: scaffold 후 `bun test` 또는 `bun run test`
- 통합 검증: scaffold 후 oRPC client/server roundtrip 테스트
- UI 확인: scaffold 후 Vite dev server에서 기본 화면 확인

## 관련 문서

- `docs/rule/tooling-and-package-manager.md`
- `docs/rule/api-contracts.md`
- `docs/feature/_template.md`
