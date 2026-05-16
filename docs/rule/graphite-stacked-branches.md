# 규칙: Graphite stacked branch

## 목적

feature 작업을 작은 step 단위로 나누고, 각 step을 `gt` 기반 stacked branch로 관리한다.

## 적용 범위

- feature 구현 작업
- `docs/feature/{name}/step/` 문서
- 브랜치 생성, PR 생성, 리뷰 반영

## 규칙

1. feature 작업은 `docs/feature/{name}/step/`에 step 문서를 먼저 만든다.
2. step 하나는 브랜치 하나와 대응한다.
3. 첫 step 브랜치는 `main`에서 시작한다.
4. 같은 feature의 후속 step 브랜치는 직전 step 브랜치를 parent로 삼는다.
5. 브랜치 생성과 stack 관리는 `gt` 명령을 사용한다.
6. 첫 step은 `gt create <branch-name> --onto main`으로 만든다.
7. 후속 step은 `gt create <branch-name> --onto <parent-branch>`로 만든다.
8. PR 제출은 필요한 범위에 따라 `gt submit` 또는 `gt submit --stack`을 사용한다.
9. PR 제목과 커밋 메시지는 `[ticket-no] {title}` 형식을 사용한다.
10. 티켓번호가 없으면 `{title}`만 사용한다.

## 금지 사항

- feature step을 문서 없이 큰 단일 브랜치로 진행하는 것
- 같은 feature의 의존 step을 서로 독립 브랜치처럼 만드는 것
- Conventional Commit 형식으로 커밋 메시지나 PR 제목을 작성하는 것

## 동기화

- `AGENTS.md`
- `docs/README.md`
- `docs/feature/{name}/step/`
