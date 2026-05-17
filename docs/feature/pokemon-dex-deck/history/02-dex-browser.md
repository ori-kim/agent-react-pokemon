# 변경 이력: 포켓몬 도감 브라우저

## 작업 일자

- 2026-05-17

## 변경 사항

- `codex/pokemon-dex-browser` 브랜치를 `codex/pokemon-api-contracts` 위에 만들었다.
- Vite dev server에서 `/rpc/*`를 처리하는 oRPC middleware를 추가했다.
- 브라우저용 포켓몬 catalog oRPC client wrapper를 추가했다.
- React Query provider를 app entry에 연결했다.
- `/pokemon` route, view, usecase panel을 추가했다.
- PokemonCn 방향의 parchment, scarlet, yellow accent 기반 도감 UI를 추가했다.
- 포켓몬 목록, 이름 검색, 상세, 타입, 기본 스탯, 특성, 진화 흐름을 렌더링한다.

## 결정

- `/pokemon`을 도감 브라우저 route로 둔다.
- 검색은 MVP에서 정확한 영문 이름 또는 ID detail 조회로 시작한다.
- list는 첫 페이지 24마리로 시작하고, 페이지네이션은 후속 단계로 둔다.
- usecase는 UI 상태만 관리하고, PokéAPI 호출과 응답 정규화는 oRPC procedure에 위임한다.

## 검증

- `bun test src/features/pokemon-catalog/api/client.test.ts`
- `bun run ci`
- `bun run dev:raw`
- `curl -X POST http://127.0.0.1:5190/rpc/list`
- `curl -X POST http://127.0.0.1:5190/rpc/detail`
- `curl http://127.0.0.1:5190/pokemon`

## 남은 작업

- 브라우저 스크린샷 기반 UI 검증은 별도 도구가 준비되면 수행한다.
- 목록 페이지네이션과 타입 필터는 후속 도감 고도화에서 다룬다.
- 레벨 조정과 덱 담기는 `03-level-deck-builder`에서 구현한다.
