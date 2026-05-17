# 아키텍처: 프론트엔드 계층 경계

## 요약

업무 화면 코드는 TanStack Start app adapter, view composition, leaf usecase, feature contract, shared foundation의 단방향 계층으로 구성한다.

## 목표

- route 입력과 사용자 flow 구현을 분리한다.
- 화면 flow마다 독립적으로 이해 가능한 leaf usecase를 만든다.
- API contract와 반복 도메인 코드는 feature에 모은다.
- 비즈니스 로직은 backend oRPC procedure에서 처리하고 프론트엔드는 query-options 조합만 사용한다.
- 도메인 없는 공통 기반만 shared에 둔다.

## 계층

```text
app       TanStack Start app adapter and HTTP adapter
views     route input normalization, page composition
usecases  leaf user UI flow vertical slice
features  domain API/server contract, model, repeated domain UI/util
shared    domain-free provider/ui/network/util
```

## 비즈니스 로직 경계

- `views`와 `usecases`는 UI 제어 상태와 사용자의 임시 클라이언트 상태만 관리한다.
- scoring, ranking, eligibility, 외부 API 응답 정규화 같은 일반 비즈니스 로직은 feature server에서 처리한다.
- 프론트엔드는 feature API가 제공한 query-options와 mutation-options를 조합해 oRPC procedure output을 렌더링한다.

## 의존 방향

```text
src/app
  -> src/views
  -> src/shared

src/views
  -> src/usecases
  -> src/shared

src/usecases
  -> src/features
  -> src/shared

src/features
  -> src/shared

src/shared
  -> external libraries
```

## app 계층

`src/app`은 TanStack Start와 선택된 router/server adapter에 묶이는 유일한 계층이다.

- TanStack Start route, router adapter, root app shell을 둔다.
- route adapter가 필요하면 `src/views`에 route input을 넘긴다.
- HTTP adapter가 필요하면 `src/app/server/**`에 둔다.
- `src/app/server/**`는 feature server/API config와 shared network utility를 import할 수 있다.
- `src/app/server/**`는 UI component, view, usecase를 import하지 않는다.

## 목표 폴더

```text
src/
  app/
  views/
  usecases/
  features/
  shared/{package}/component|utils/
```

세부 폴더는 실제 feature가 생길 때 필요한 만큼 만든다. 빈 범용 폴더를 많이 만드는 것보다 계층 경계를 지키는 것이 우선이다.

## 결정된 것

- `src/features/{feature}/views`는 신규 코드에서 만들지 않는다.
- usecase는 domain 하위 폴더를 만들지 않고 flat하게 둔다.
- 여러 usecase를 한 페이지에 조합해야 하면 `src/views`에서 배치한다.
- `src/app` 밖의 계층은 TanStack Start나 router package에 직접 묶이지 않는다.
- router package는 `src/app` adapter 안에서 교체 가능해야 한다.

## 결정 필요

- query client와 oRPC server adapter의 버전 변경은 별도 reference 문서에서 확인한다.

## 관련 문서

- `docs/rule/frontend-import-boundaries.md`
- `docs/rule/backend-business-logic-boundary.md`
- `docs/rule/frontend-naming-and-promotion.md`
- `docs/rule/frontend-domain-names.md`
- `docs/rule/react-component-composition.md`
- `docs/workflow/frontend-screen-scaffold.md`
