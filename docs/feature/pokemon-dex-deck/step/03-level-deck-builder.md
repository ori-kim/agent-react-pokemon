# 기능 단계: 레벨 덱 빌더

## 목표

사용자가 포켓몬의 레벨을 조정해 덱 후보에 담고, 덱 요약을 확인하고, 브라우저에 복원할 수 있게 한다.

## 브랜치

- 브랜치명: `codex/pokemon-level-deck-builder`
- parent branch: `codex/pokemon-dex-browser`
- 작업 워크플로우: `docs/workflow/feature-document-workflow.md`
- 브랜치 워크플로우: `docs/workflow/graphite-stacked-branches.md`
- PR 제목: `Add Pokemon deck builder`

## 선행 조건

- `codex/pokemon-dex-browser`
- 포켓몬 상세 모델
- 레벨별 파생 능력치 procedure

## 작업 단계

1. 문서 확인: storage sync를 usecase 이상에서 합성한다는 규칙을 확인한다.
2. 계약 또는 schema 정의: 덱 포켓몬 id, 레벨, slot 목록과 덱 요약 procedure output을 만든다.
3. 서버 구현: 레벨 능력치와 덱 요약 계산 procedure를 만든다.
4. 클라이언트 연결: localStorage 복원과 저장은 usecase에서 처리하고, 계산은 queryOptions로 요청한다.
5. UI 구현: PokemonCn 테마를 적용한 레벨 조정, 포켓몬 담기, 제거, 덱 요약 패널을 만든다.
6. 검증: 새로고침 후 덱 복원과 잘못된 저장값 복구를 확인한다.
7. 이력 기록: 완료 후 history 문서를 남긴다.

## 제외 범위

- 실제 포켓몬 배틀 룰 완전 재현
- 사용자 계정
- 서버 저장
- 프론트엔드 레벨 능력치 계산

## 검증 방법

- 타입 검증: `bun run typecheck`
- 자동 테스트: `bun run test`
- 수동 확인: 포켓몬 추가, 레벨 변경, 제거, 새로고침 복원 확인
- 접근성 확인: 레벨 조정과 담기/제거 control name 확인
- 테마 확인: HpBar, MenuList, DialogueBox 계열 표현이 PokemonCn 기준과 충돌하지 않는지 확인

## 완료 후 업데이트

- 갱신할 기능 문서: `docs/feature/pokemon-dex-deck/README.md`
- 기록할 history 문서: `docs/feature/pokemon-dex-deck/history/03-level-deck-builder.md`
