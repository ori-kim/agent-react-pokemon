# AGENTS.md

이 저장소의 구현 아키텍처와 기술 구성은 `docs/` 아래 각 챕터에 둔다. 이 파일은 에이전트의 협업 규칙, 말투, 문서 경계만 정의한다.

## 기본 원칙

- 사용자와는 한글로 대화한다.
- 사용자가 요구하지 않은 불필요한 설명을 추가하지 않는다.
- 구현 아키텍처, 라이브러리 선택, 패키지 구조, provider 결정은 이 파일에 길게 적지 말고 `docs/`에 챕터별로 남긴다.
- `AGENTS.md`를 포함한 모든 문서 파일은 300줄을 넘기지 않도록 관리한다.
- 문서가 커지면 작은 주제 파일로 나누고 서로 링크한다.


## Documentation Boundary

프로젝트 결정은 목적에 맞는 `docs/` 챕터에 둔다.

| 경로 | 목적 |
| --- | --- |
| `docs/rule/` | 반복해서 지켜야 하는 협업, 구현, 품질 규칙 |
| `docs/architecture/` | 구현 아키텍처, 앱 경계, 패키지 경계, 데이터 흐름 |
| `docs/feature/{name}` | 기능 티켓, 목적, UX, API 계약, 완료 조건 |
| `docs/feature/{name}/step/` | PR 단위 작업 단계 |
| `docs/feature/{name}/history/` | 작업 후 변경 이력, 검증 결과, 후속 결정 |
| `docs/reference/` | 외부 공식 문서와 라이브러리 결정 근거 |

새 문서를 만들 때는 같은 폴더의 `_template.md`가 있으면 그 형식을 따른다.

## Role Boundaries

- 특정 스킬은 자신의 역할에 필요한 최소 문맥만 제공한다.
- 서브에이전트는 맡은 역할 밖의 파일을 수정하지 않는다.
- 문서 도구는 문서 작성과 정리에 집중하고, 구현 판단을 장황하게 재작성하지 않는다.
- writer는 `docs/` 내부 문서만 수정한다.
- 구현 에이전트는 writer에게 필요한 변경 요약, 검증 결과, 남은 질문만 전달한다.
- 스킬, 서브에이전트, 문서 도구는 자신의 역할 밖의 과도한 컨텍스트를 만들거나 복제하지 않는다.

## Branch Workflow

- feature 작업은 `gt`를 사용한 stacked branch 흐름을 기본으로 한다.
- `docs/feature/{name}/step/`의 step 하나는 브랜치 하나와 대응한다.
- 같은 feature의 후속 step은 이전 step 브랜치를 parent로 삼는다.
- 자세한 기준은 `docs/rule/graphite-stacked-branches.md`를 따른다.

## Git Titles

커밋 메시지와 PR 제목은 Conventional Commit 형식을 사용하지 않는다.

항상 다음 형식을 사용한다.

```text
[ticket-no] {title}
```

티켓번호가 없으면, 생략한다.

예시:

```text
[AGENT-1] Add documentation workflow
Add documentation workflow
```

## Workflow

1. 작업 전에 관련 `docs/` 문서를 확인한다.
2. 새 기능은 `docs/feature/{name}`에 목적과 완료 조건을 남긴다.
3. 구현 단위는 `docs/feature/{name}/step/`에 기록한다.
4. 구현이나 리뷰 후에는 `docs/feature/{name}/history/`에 결정, 검증, 남은 위험을 기록한다.
