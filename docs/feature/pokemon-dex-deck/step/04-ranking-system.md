# 기능 단계: 성장 랭킹

## 목표

덱 후보 포켓몬의 기본 스탯, 레벨, 진화 단계, 타입 구성을 backend에서 조합해 덱 점수와 랭킹 섹션을 만든다.

## 브랜치

- 브랜치명: `codex/pokemon-growth-ranking`
- parent branch: `codex/pokemon-level-deck-builder`
- 작업 워크플로우: `docs/workflow/feature-document-workflow.md`
- 브랜치 워크플로우: `docs/workflow/graphite-stacked-branches.md`
- PR 제목: `Add Pokemon growth ranking`

## 선행 조건

- `codex/pokemon-level-deck-builder`
- 포켓몬 스탯, 레벨, 진화 단계, 타입 구성 모델

## 작업 단계

1. 문서 확인: feature utility와 usecase 합성 규칙을 확인한다.
2. 계약 또는 schema 정의: 덱 점수 입력과 랭킹 item output schema를 만든다.
3. 서버 구현: 포켓몬 상세, 레벨, 덱 후보를 조합하는 랭킹 procedure를 만든다.
4. 클라이언트 연결: 덱 후보 state를 procedure input으로 전달하고 queryOptions output을 렌더링한다.
5. UI 구현: PokemonCn 테마를 적용해 덱 점수, 포켓몬별 순위, 점수 근거를 보여준다.
6. 검증: 점수 산식 fixture와 빈 덱 상태를 확인한다.
7. 이력 기록: 완료 후 history 문서를 남긴다.

## 제외 범위

- 실제 게임 밸런스 재현
- 외부 리더보드
- 실시간 경쟁 랭킹
- 프론트엔드 랭킹 점수 계산

## 검증 방법

- 타입 검증: `bun run typecheck`
- 자동 테스트: `bun run test`
- 수동 확인: 선택 포켓몬, 레벨, 덱 구성 변경에 따른 점수 변화 확인
- 접근성 확인: 점수 근거가 텍스트로도 이해되는지 확인
- 테마 확인: StatHexagon, HpBar, DialogueBox 계열 표현이 PokemonCn 기준과 충돌하지 않는지 확인

## 완료 후 업데이트

- 갱신할 기능 문서: `docs/feature/pokemon-dex-deck/README.md`
- 기록할 history 문서: `docs/feature/pokemon-dex-deck/history/04-ranking-system.md`
