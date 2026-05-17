---
name: fullstack-docs-workflow
description: Project-local documentation workflow. Use this skill before writing, reorganizing, reviewing, or updating docs in this repository. Keep it focused on documentation management only; do not store implementation architecture or technology decisions in this skill.
license: MIT
metadata:
  author: project
  version: "0.2.0"
---

# Fullstack Docs Workflow

이 스킬은 문서 관리 방법론만 다룬다. 구현 아키텍처, 라이브러리 선택, 패키지 구조, provider 결정은 `docs/` 아래의 주제별 문서에 둔다.

## 문서 확인 순서

1. `AGENTS.md`에서 협업 규칙과 역할 경계를 확인한다.
2. `docs/README.md`에서 문서 폴더 역할을 확인한다.
3. 작업 주제에 맞는 `docs/` 문서를 찾는다.
4. 관련 문서가 없으면 가장 작은 초안을 만든다.
5. 같은 폴더에 `_template.md`가 있으면 그 형식을 따른다.

## 문서 작성 원칙

- 한국어로 작성한다.
- 문서는 작고 실행 가능하게 유지한다.
- 한 문서가 300줄을 넘기지 않도록 쪼갠다.
- 구현된 사실, 결정된 규칙, 미정 질문, 다음 액션을 구분한다.
- 같은 내용을 스킬, 서브에이전트 정의, `AGENTS.md`, `docs/`에 중복해서 길게 쓰지 않는다.
- 현재성에 민감한 외부 라이브러리 정보는 `docs/reference/`에 출처와 확인 날짜를 남긴다.

## 문서 갱신 위치

- 함수 표현, React 컨벤션, 타입 규칙 같은 실제 개발 규칙은 `docs/rule/`에 둔다.
- 형상 추적, 브랜치, PR, feature 폴더 작업관리 방식은 `docs/workflow/`에 둔다.
- 구현 아키텍처와 구조 결정은 `docs/architecture/`에 둔다.
- 기능 명세는 `docs/feature/{name}`에 둔다.
- PR 단위 실행 계획은 `docs/feature/{name}/step/`에 둔다.
- 구현 후 변경 이력과 검증 결과는 `docs/feature/{name}/history/`에 둔다.
- 외부 공식 문서 요약과 근거는 `docs/reference/`에 둔다.

## Writer Delegation

문서 작성, 문서 정리, 구현 후 요약은 writer 서브에이전트에게 위임할 수 있다.

writer 정의:

- `.agents/agents/writer.md`

writer에게 전달할 입력은 짧게 유지한다.

- 사용자 요청
- 변경 파일 요약
- 결정된 사항
- 검증 명령과 결과
- 남은 질문

## 완료 보고

작업을 마칠 때는 다음만 짧게 보고한다.

- 생성 또는 수정한 문서
- 문서에 남긴 결정
- 실행한 검증
- 남은 질문
