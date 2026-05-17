# 기능 단계: 포켓몬 도감 브라우저

## 목표

포켓몬 검색, 목록, 상세, 타입/스탯, 간략 능력치, 진화 흐름을 보는 도감 중심 MVP 화면을 만든다.

## 브랜치

- 브랜치명: `codex/pokemon-dex-browser`
- parent branch: `codex/pokemon-api-contracts`
- 작업 워크플로우: `docs/workflow/feature-document-workflow.md`
- 브랜치 워크플로우: `docs/workflow/graphite-stacked-branches.md`
- PR 제목: `Add Pokemon dex browser`

## 선행 조건

- `codex/pokemon-api-contracts`
- 포켓몬 목록과 상세 query contract
- 진화 흐름 모델

## 작업 단계

1. 문서 확인: screen scaffold, composition, import boundary 문서를 확인한다.
2. 계약 또는 schema 정의: 상세 화면에서 필요한 view model을 정한다.
3. 서버 구현: 도감 화면에 필요한 data shape가 부족하면 procedure output을 보강한다.
4. 클라이언트 연결: 포켓몬 목록과 상세 queryOptions를 usecase에서 합성한다.
5. UI 구현: PokemonCn 테마를 적용한 `/pokemon` route, view, usecase panel, feature UI를 만든다.
6. 검증: loading, empty, error, success 상태를 확인한다.
7. 이력 기록: 완료 후 history 문서를 남긴다.

## 제외 범위

- 레벨 조정
- 덱 담기
- 성장 점수 랭킹
- PokéAPI 직접 fetch 또는 응답 정규화

## 검증 방법

- 타입 검증: `bun run typecheck`
- 자동 테스트: `bun run test`
- 수동 확인: `bun run dev` 후 검색, 상세, 진화 흐름, `/api/rpc/*` 응답 확인
- 접근성 확인: 검색 입력 label, 포켓몬 선택 버튼 name 확인
- 테마 확인: TypeBadge, StatHexagon, DialogueBox 계열 표현이 PokemonCn 기준과 충돌하지 않는지 확인

## 완료 후 업데이트

- 갱신할 기능 문서: `docs/feature/pokemon-dex-deck/README.md`
- 기록할 history 문서: `docs/feature/pokemon-dex-deck/history/02-dex-browser.md`
