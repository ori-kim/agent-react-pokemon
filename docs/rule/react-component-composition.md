# 규칙: React 컴포넌트 합성

## 목적

shared, feature, usecase, view의 UI 작성 방식을 고정해 컴포넌트를 결정적이고 테스트 가능한 building block으로 유지한다.

## 적용 범위

- `src/shared`
- `src/features`
- `src/usecases`
- `src/views`
- React component, hook, pure utility

## shared UI

`shared`는 도메인 없는 기술적/구조적 데이터와 UI만 다룬다.

shared 내부는 패키지나 기반 도구 이름으로 한 번 더 나눈다.

```text
src/shared/{package}/component/
src/shared/{package}/utils/
```

예: `src/shared/shadcn/component`, `src/shared/shadcn/utils`, `src/shared/base-ui/component`, `src/shared/composition/component`

`src/shared/shadcn/component`는 shadcn/ui registry에서 생성한 primitive 보관 위치다. registry 원본 component는
접근성, 측정, portal, style injection을 위해 내부 effect를 가질 수 있다. 프로젝트 고유 shared component는
`src/shared/{package}/component`에 별도 패키지 이름으로 만들고 아래 결정성 규칙을 따른다.

허용 예:

- `FileNode`, `FileTree`, `PathSegment`
- `Timestamp`, `DateRange`, `Duration`
- `JsonValue`, `KeyValueItem`
- `PageCursor`, `PaginationState`
- `ComposeProvider`

금지 예:

- `Product`, `Cart`, `User`처럼 서비스 도메인 이름이 필요한 모델
- 특정 API 응답 타입에 직접 묶인 UI
- 특정 feature의 업무 의미를 알아야 이해되는 component

## feature UI

`feature`는 한 도메인 모델과 그 모델을 소화하는 합성 가능한 UI를 제공한다.

1. 도메인 모델 props는 `value`, `data`, `items`처럼 응집된 이름을 사용한다.
2. `open`, `hidden`, `onClick` 같은 UI 제어 props는 해당 분기나 동작이 필요한 leaf component에만 둔다.
3. 큰 boolean/variant props로 분기하기보다 결정적인 컴포넌트 조합과 union type을 우선한다.
4. `*Feature` component는 provider-only component다.
5. `*Feature`는 DOM wrapper를 렌더링하지 않는다.
6. DOM이 필요하면 `*Card`, `*Panel`, `*List`, `*View`, `*Button`처럼 목적이 드러나는 컴포넌트를 명시한다.

예:

```tsx
<ShopItemsFeature value={items}>
  <ShopItemsCard />
  <ShopItemsPriceSummary />
</ShopItemsFeature>
```

## export 규칙

기본 public API는 named export다.

```tsx
export {
  ShopItemsFeature,
  ShopItemsCard,
  ShopItemsList,
  ShopItemsPriceSummary,
};
```

`ShopItems.Root`, `ShopItems.List` 같은 object namespace API는 선택 사항이다. 문서와 기본 예시는 tree shaking과 import 추적이 쉬운 named export를 기준으로 작성한다.

## usecase 합성

`usecase`는 feature compound component를 합성해 사용자 flow를 만든다.

1. 여러 feature provider를 합칠 때는 `shared/composition/component`의 `ComposeProvider`를 사용한다.
2. usecase는 도메인 모델을 조합해 화면의 의미를 만든다.
3. feature component를 수정하지 않고 조합으로 새 화면을 만든다.
4. data fetching, mutation, URL sync, storage sync, permission check, clock subscription은 usecase 이상에서 합성한다.

예:

```tsx
<ComposeProvider
  providers={[
    [ShopItemsFeature, { value: items }],
    [ShopCartFeature, { value: cart }],
  ]}
>
  <ShopCartItemsPanel />
</ComposeProvider>
```

## view section 경계

`view`는 usecase를 화면 섹션에 배치한다.

1. 단순 화면은 별도 `*SectionView`를 생략할 수 있다.
2. 비동기와 오류 경계는 항상 section 단위로 둔다.
3. 복잡해진 섹션은 `*SectionView`로 승격한다.

```tsx
<SectionErrorBoundary>
  <Suspense fallback={<ShopItemsSectionSkeleton />}>
    <ShopItemsListPanel />
  </Suspense>
</SectionErrorBoundary>
```

## 결정적 컴포넌트

`shared`와 `feature`의 UI component와 pure utility는 결정적이어야 한다.

1. 같은 props와 context 입력이면 같은 UI나 결과를 낸다.
2. URL, storage, network, permission, current time, random 값을 직접 읽지 않는다.
3. 외부 상태 연결을 위한 `useEffect`를 두지 않는다.
4. 외부 환경 값은 usecase, view, app에서 주입한다.
5. 테스트는 props와 context 기반으로 가능해야 한다.

`features/{feature}/api`와 `features/{feature}/server`는 effect를 가질 수 있다. 대신 mock 가능한 contract와 테스트 경계를 둔다.

`src/shared/shadcn/component`의 registry component는 effect 금지 규칙의 예외다. 이 component를 조합해 만든
프로젝트 고유 wrapper와 feature UI는 다시 결정적 컴포넌트 규칙을 따른다.

## JSON 표현 가능성

UI는 필요할 때 JSON render tree로 표현 가능한 구조를 유지한다.

1. 주요 구조는 `type`, `props`, `children`으로 설명 가능해야 한다.
2. 숨은 조건 분기, ad-hoc render callback, 암묵적 side effect를 남발하지 않는다.
3. 스냅샷 테스트, 문서화, Figma 렌더링, json-render preview가 필요하면 같은 구조를 descriptor로 추출할 수 있어야 한다.
4. descriptor 파일은 항상 만들지 않는다.
5. 복잡한 합성에는 선택적으로 `*.render-tree.ts`를 둘 수 있다.

## React Compiler

1. 수동 memoization을 기본값으로 삼지 않는다.
2. React Compiler와 lint rule이 이해할 수 있는 순수한 렌더링 로직을 우선한다.
3. `useMemo`, `useCallback`, `memo`는 측정된 필요나 명확한 참조 안정성 요구가 있을 때 사용한다.
4. formatter와 linter를 우선하고, 검증은 scaffold 후 `bun run ci`에 수렴시킨다.

## 관련 문서

- `docs/rule/frontend-import-boundaries.md`
- `docs/rule/frontend-naming-and-promotion.md`
- `docs/architecture/frontend-layer-boundaries.md`
- `docs/reference/react-compound-components.md`
