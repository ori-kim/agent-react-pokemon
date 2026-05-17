# 변경 이력: 포켓몬 API 계약

## 작업 일자

- 2026-05-17

## 변경 사항

- `@orpc/server`, `@orpc/client`, `@orpc/tanstack-query`, `@tanstack/react-query`를 추가했다.
- `pokemon-catalog` feature에 PokéAPI 응답을 앱 schema로 정규화하는 backend service를 추가했다.
- 포켓몬 목록, 상세, 덱 랭킹 input/output schema를 추가했다.
- PokéAPI fetch adapter를 `server/adapters/pokeapi` 아래에 분리했다.
- backend service를 oRPC router procedure로 노출했다.
- 프론트엔드가 직접 query key나 fetcher를 만들지 않도록 oRPC client 기반 queryOptions factory를 추가했다.

## 결정

- API key는 사용하지 않고 공개 PokéAPI만 호출한다.
- 레벨 범위는 1~100, 덱 슬롯은 최대 3마리로 둔다.
- 첫 점수 산식은 `0.5 + level / 100` 배율을 base stats에 적용한 뒤 합산한다.
- 타입, 진화 단계 가중치는 후속 랭킹 단계에서 확장한다.

## 검증

- `bun run test -- src/features/pokemon-catalog/server/service.test.ts src/features/pokemon-catalog/api/query/pokemon-query-options.test.ts`
- `bun run typecheck`
- `bun run check:architecture`
- `bun run lint`

## 남은 작업

- 실제 route와 server runtime 연결은 별도 단계에서 붙인다.
- `/pokemon` 화면과 PokemonCn 테마 UI는 `02-dex-browser`에서 구현한다.
- 덱 저장과 고급 랭킹 가중치는 후속 단계에서 구현한다.
