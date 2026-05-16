# 규칙: Contract-first 풀스택 아키텍처

## 목적

이 보일러플레이트는 UI와 서버를 동시에 빠르게 만들되, API 계약과 도메인 규칙이 프레임워크 내부에 흩어지지 않게 한다. oRPC와 Zod를 기준으로 계약을 먼저 세우고, React/Vite 앱과 서버 구현이 그 계약을 공유하게 한다.

## 적용 범위

- API 라우트와 클라이언트 호출
- 입력 검증과 응답 스키마
- 도메인 모델과 서버 액션
- 프론트엔드 폼과 데이터 표시
- 배포 플랫폼별 adapter

## 규칙

1. API 계약은 oRPC와 Zod 스키마를 기준으로 먼저 정의한다.
2. UI 컴포넌트는 API 응답 shape를 임의로 추정하지 말고 계약 또는 SDK 타입에서 가져온다.
3. 도메인 로직은 Vite, React, 서버 runtime, DB provider에 직접 묶이지 않는 순수 TypeScript 경계에 둔다.
4. 배포 provider, DB provider, OAuth provider 같은 외부 서비스는 adapter 또는 integration 경계 뒤에 둔다.
5. shadcn/ui와 Tailwind v4는 React DOM 앱의 기본 UI 작성 경로로 사용한다.
6. Base UI 계층은 접근성 primitive나 shadcn/ui로 표현하기 어려운 상호작용의 하위 레이어로 사용한다.
7. 새 기능은 `docs/feature/`에 사용자 흐름, 계약, 상태, 완료 조건을 먼저 적는다.

## 금지 사항

- API request/response 타입을 화면 컴포넌트 안에서만 선언하는 것
- 서버 구현의 내부 DB shape를 그대로 public contract로 노출하는 것
- provider SDK를 앱 전역에서 직접 import해 이식성을 떨어뜨리는 것
- shadcn/ui 컴포넌트를 모바일/데스크톱 공통 추상화처럼 문서화하는 것

## 동기화

- `docs/architecture/boilerplate-baseline.md`
- `docs/feature/`
- contract/schema package
- server route package
- typed client 또는 SDK package
