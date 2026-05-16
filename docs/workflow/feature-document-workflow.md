# 워크플로우: feature 문서 작업관리

## 목적

feature 작업을 티켓, step, history로 나누어 기획, 구현, 검증 이력이 섞이지 않게 관리한다.

## 적용 범위

- 새 feature 명세
- feature 구현 전 step 분리
- 구현 후 history 기록
- writer 서브에이전트에게 전달할 문서 작업

## 절차

1. 새 feature는 `docs/feature/{name}/` 아래에 만든다.
2. feature 목적, 사용자 흐름, API 계약, 완료 조건을 feature 문서에 적는다.
3. 구현 단위는 `docs/feature/{name}/step/` 아래에 나눈다.
4. step 문서에는 목표, parent branch, 제외 범위, 검증 방법을 적는다.
5. 구현 후 `docs/feature/{name}/history/`에 변경 요약, 결정, 검증, 다음 작업을 적는다.
6. 브랜치와 PR 흐름은 `docs/workflow/graphite-stacked-branches.md`를 따른다.

## 템플릿 위치

- 기능 문서 템플릿: `docs/feature/_template.md`
- step 문서 템플릿: `docs/feature/step/_template.md`
- history 문서 템플릿: `docs/feature/history/_template.md`

템플릿은 root에 두고, 실제 문서는 `docs/feature/{name}/` 아래에 복사해 작성한다.

## 기록 위치

- 작업 전 기록: `docs/feature/{name}/`
- 작업 중 기록: `docs/feature/{name}/step/`
- 작업 후 기록: `docs/feature/{name}/history/`

## 동기화

- `docs/AGENT.md`
- `docs/feature/_template.md`
- `docs/feature/step/_template.md`
- `docs/feature/history/_template.md`
