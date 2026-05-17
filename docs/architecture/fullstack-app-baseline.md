# 아키텍처: 풀스택 앱 기준

## 요약

이 저장소는 React 기반 풀스택 웹앱을 만든다. 기본 방향은 계약 우선 개발, 계층 경계, 에이전트 친화적 문서화를 함께 유지하는 것이다.

## 목표

- 빠른 React 웹앱 개발과 명확한 서버 계약을 함께 제공한다.
- API, 도메인, UI, provider integration 경계를 분리해 여러 배포 환경으로 옮기기 쉽게 한다.
- 에이전트가 기능 단위 문서, step 문서, history 문서를 읽고 결정적으로 작업할 수 있게 한다.
- 라이브러리 버전과 생성 명령은 실제 작업 시점에 공식 문서로 다시 확인한다.

## 예정 경계

- 앱: TanStack Start 기반 React 풀스택 앱
- API 계약: oRPC procedure와 Zod schema
- UI: 교체 가능한 UI adapter와 primitive
- 도메인: provider와 framework에 묶이지 않는 순수 TypeScript
- 서버 구현: feature별 `server/router.ts`, `service.ts`, `repository.ts`
- HTTP adapter: TanStack Start Server Route와 Fetch API handler
- 외부 연동: feature server adapter
- 검증: TypeScript, Vitest, 문서화된 수동 확인

## 권장 소스 분리

- `src/app`: TanStack Start route, app shell, framework adapter, HTTP server adapter
- `src/views`: route input 정규화와 page composition
- `src/usecases`: leaf 사용자 flow
- `src/features/{feature}/api`: Zod schema, oRPC contract, typed client, query/mutation options
- `src/features/{feature}/server`: oRPC producer, service, repository, provider adapter
- `src/shared/{package}/component|utils`: 도메인 없는 공통 UI, provider, network, util

## 데이터 흐름

1. React 화면이 사용자 입력을 받는다.
2. form schema 또는 command schema가 Zod로 검증된다.
3. typed client가 oRPC 계약을 통해 서버 procedure를 호출한다.
4. oRPC producer는 feature service를 호출한다.
5. service는 repository 또는 provider adapter를 사용한다.
6. 응답은 contract에 정의된 타입으로 UI에 돌아온다.
7. UI는 계약 타입을 기준으로 상태와 표시를 갱신한다.

## 결정된 것

- Bun을 기본 런타임과 패키지 매니저로 사용한다.
- 단일 React DOM 앱으로 시작한다.
- API는 contract-first 기준으로 둔다.
- Router, UI registry, primitive, formatter는 adapter처럼 교체 가능하게 둔다.
- adapter 교체는 `app`, `views`, `usecases`, `features`, `shared` 경계를 유지하는 조건에서 허용한다.
- 서버 runtime은 TanStack Start Server Route를 사용한다.
- oRPC producer는 Start Server Route에서 Fetch API handler로 서빙한다.
- 문서는 `docs/rule`, `docs/workflow`, `docs/architecture`, `docs/feature/{name}`, `docs/feature/{name}/step`, `docs/feature/{name}/history`로 나눈다.

## 결정 필요

- DB와 auth provider의 첫 adapter를 무엇으로 둘지 결정해야 한다.

## 검증 방법

- 타입 검증: `bun run typecheck`
- 테스트: `bun run test`
- 통합 검증: oRPC client/server roundtrip 테스트
- UI 확인: TanStack Start dev server에서 주요 화면 확인
- 전체 검증: `bun run ci`

## 관련 문서

- `docs/rule/tooling-and-package-manager.md`
- `docs/rule/tooling-determinism.md`
- `docs/rule/api-contracts.md`
- `docs/rule/frontend-domain-names.md`
- `docs/reference/tooling-stack.md`
- `docs/feature/_template.md`
