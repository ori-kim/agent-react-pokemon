# 규칙: 백엔드 비즈니스 로직 경계

## 목적

프론트엔드는 화면 제어와 클라이언트 상태 제어에 집중하고, 도메인 판단과 파생 계산은 backend oRPC procedure에서 일관되게 처리한다.

## 적용 범위

- `src/app`
- `src/views`
- `src/usecases`
- `src/features/{feature}/api`
- `src/features/{feature}/server`
- 외부 API adapter와 query-options, mutation-options

## 규칙

1. 일반 비즈니스 로직은 `src/features/{feature}/server/service.ts`에 둔다.
2. 외부 API 호출과 응답 정규화는 `src/features/{feature}/server/adapters/{provider}`와 service에서 처리한다.
3. backend는 oRPC procedure로 비즈니스 결과를 노출한다.
4. `src/features/{feature}/api/query`와 `mutation`은 oRPC procedure를 감싼 query-options, mutation-options만 제공한다.
5. `src/views`와 `src/usecases`는 queryOptions와 mutationOptions를 조합해서 호출한다.
6. `src/views`와 `src/usecases`는 query key, fetcher, upstream API URL, scoring, eligibility, normalization 로직을 만들지 않는다.
7. 프론트엔드가 유지할 수 있는 상태는 UI 제어 상태와 사용자의 임시 클라이언트 상태로 제한한다.
8. 클라이언트 상태가 비즈니스 계산에 필요하면 값만 oRPC input으로 전달하고, 계산 결과는 procedure output을 사용한다.
9. 표시용 format, focus, open, selected tab, pending input 같은 순수 UI 결정은 프론트엔드에서 처리할 수 있다.
10. 사용자 입력의 primitive 제약은 프론트엔드에서 보조할 수 있지만, 최종 검증과 업무 판정은 backend schema와 service가 수행한다.

## 허용 예

- 검색어, 선택된 포켓몬 id, 덱 slot, 레벨 입력값을 usecase state로 보관한다.
- usecase가 `getPokemonDeckRankingQueryOptions({ deck })`를 호출한다.
- view가 route input을 정규화해 usecase에 넘긴다.
- feature UI가 procedure output의 `rankingItems`를 그대로 렌더링한다.

## 금지 사항

- usecase에서 포켓몬 스탯, 레벨, 타입을 조합해 랭킹 점수를 계산하는 것.
- view에서 API 응답을 순회해 도메인 모델로 정규화하는 것.
- component 내부에서 외부 API를 직접 fetch하는 것.
- query key나 fetcher를 화면 파일에서 새로 만드는 것.
- backend procedure가 이미 제공하는 결과를 프론트엔드에서 다시 계산하거나 다르게 해석하는 것.

## 동기화

- `docs/rule/api-contracts.md`
- `docs/rule/frontend-import-boundaries.md`
- `docs/architecture/frontend-layer-boundaries.md`
- `docs/workflow/frontend-screen-scaffold.md`
- `docs/feature/{name}/`
