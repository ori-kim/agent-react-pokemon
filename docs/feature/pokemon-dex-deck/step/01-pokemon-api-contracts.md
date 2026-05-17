# 기능 단계: 포켓몬 API 계약

## 목표

PokéAPI를 앱 내부 포켓몬, 성장, 레벨, 덱, 랭킹 모델로 정규화하는 backend oRPC procedure와 query contract를 만든다.

## 브랜치

- 브랜치명: `codex/pokemon-api-contracts`
- parent branch: `codex/pokemon-dex-deck-plan`
- 작업 워크플로우: `docs/workflow/feature-document-workflow.md`
- 브랜치 워크플로우: `docs/workflow/graphite-stacked-branches.md`
- PR 제목: `Add Pokemon API contracts`

## 선행 조건

- `docs/feature/pokemon-dex-deck/README.md`
- `docs/reference/pokeapi-public-usage.md`
- API key 없이 진행한다는 결정

## 작업 단계

1. 문서 확인: API 계약과 계층 경계 문서를 확인한다.
2. 계약 또는 schema 정의: 포켓몬 목록, 상세, 성장, 레벨, 덱, 랭킹 input/output schema를 만든다.
3. 서버 구현: PokéAPI adapter, service, oRPC router procedure를 만든다.
4. 클라이언트 연결: oRPC procedure를 감싼 feature query options를 만든다.
5. UI 구현: UI는 만들지 않는다.
6. 검증: schema parse 테스트와 cache key 테스트를 작성한다.
7. 이력 기록: 완료 후 history 문서를 남긴다.

## 제외 범위

- route, view, usecase 화면
- 덱 저장
- API key 또는 server proxy
- Pokémon TCG API 연동

## 검증 방법

- 타입 검증: `bun run typecheck`
- 자동 테스트: `bun run test`
- 수동 확인: 대표 oRPC procedure를 짧게 호출해 schema 통과 확인
- 접근성 확인: 해당 없음

## 완료 후 업데이트

- 갱신할 기능 문서: `docs/feature/pokemon-dex-deck/README.md`
- 기록할 history 문서: `docs/feature/pokemon-dex-deck/history/01-api-contracts.md`
