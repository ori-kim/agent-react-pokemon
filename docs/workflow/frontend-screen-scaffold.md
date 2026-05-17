# 워크플로우: 새 화면 스캐폴드

## 목적

새 화면을 app adapter, view, usecase, feature contract 순서로 작성해 계층 경계를 처음부터 지킨다.

## 적용 범위

- 새 route 화면
- 새 list, create, detail, manage flow
- 새 화면의 첫 작성 작업

## 절차

1. app adapter를 만든다.

```text
src/app/routes/{service}/{resource}/{flow}-route.tsx
```

app route adapter는 view만 import한다. router package가 아직 정해지지 않았으면 app route adapter는 만들지 않는다.

2. view를 만든다.

```text
src/views/{service}/{resource}/{flow}-view.tsx
```

view는 route input을 정규화하고 leaf usecase를 배치한다.

3. usecase를 만든다.

```text
src/usecases/{service}-{resource}-{flow}/
  index.ts
  {service}-{resource}-{flow}-panel.tsx
```

usecase는 사용자 flow를 구현한다. 전용 UI는 usecase 내부 `components/`에 둔다.

4. feature API contract를 만든다.

```text
src/features/{feature}/api/query/get-*-query-options.ts
src/features/{feature}/api/mutation/*-mutation-options.ts
```

usecase에서 query key, fetcher, query-options를 직접 만들지 않는다. 일반 비즈니스 로직은 backend oRPC procedure에서 처리하고, usecase는 feature가 제공한 queryOptions 조합만 사용한다.

5. feature server 구현이 필요하면 만든다.

```text
src/features/{feature}/server/router.ts
src/features/{feature}/server/service.ts
src/features/{feature}/server/repository.ts
```

6. 반복되는 도메인 UI/util만 feature로 승격한다.

```text
src/features/{feature}/components/{domain-component}/
src/features/{feature}/utils/{domain-utility}.ts
```

7. 도메인이 없는 3회 이상 반복 코드만 shared로 승격한다.

```text
src/shared/{package}/component/{generic-component}.tsx
src/shared/{package}/utils/{generic-utility}.ts
```

8. React component composition 규칙을 확인한다.

- feature root는 provider-only `*Feature`로 둔다.
- DOM component는 `*Card`, `*Panel`, `*List`, `*View`, `*Button`처럼 명시한다.
- usecase에서 여러 feature provider를 합성할 때는 `ComposeProvider`를 사용한다.

## 기록 위치

- 작업 전 기록: `docs/feature/{name}/`
- 작업 중 기록: `docs/feature/{name}/step/`
- 작업 후 기록: `docs/feature/{name}/history/`

## 검증

- route가 view만 import하는지 확인한다.
- view가 feature를 직접 import하지 않는지 확인한다.
- usecase가 다른 usecase를 import하지 않는지 확인한다.
- usecase와 view에 scoring, ranking, eligibility, normalization 로직이 없는지 확인한다.
- feature server가 app server 밖으로 import되지 않는지 확인한다.
- `docs/rule/frontend-import-boundaries.md`의 scan을 실행한다.
- 자동 검증은 `bun run check:architecture`와 `bun run ci`에 연결한다.

## 동기화

- `docs/architecture/frontend-layer-boundaries.md`
- `docs/rule/frontend-import-boundaries.md`
- `docs/rule/frontend-naming-and-promotion.md`
- `docs/rule/frontend-domain-names.md`
- `docs/rule/react-component-composition.md`
- `docs/rule/backend-business-logic-boundary.md`
- `docs/rule/tooling-determinism.md`
