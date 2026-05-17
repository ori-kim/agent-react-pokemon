# 규칙: API 계약 작성

## 목적

UI와 서버가 같은 계약을 공유하게 해서 request/response 타입, 검증, 오류 처리가 화면과 서버에 흩어지지 않도록 한다.

## 적용 범위

- API 라우트와 클라이언트 호출
- 입력 검증과 응답 스키마
- 도메인 모델과 서버 액션
- 프론트엔드 폼과 데이터 표시

## 규칙

1. API 입력과 출력은 공유 가능한 schema로 먼저 정의한다.
2. UI 컴포넌트는 API 응답 shape를 임의로 추정하지 말고 계약 또는 SDK 타입에서 가져온다.
3. 서버 구현의 내부 DB shape를 public contract로 그대로 노출하지 않는다.
4. 도메인 로직은 앱 framework와 provider SDK에 직접 묶이지 않게 둔다.
5. 새 기능은 `docs/feature/{name}/`에 사용자 흐름, 계약, 상태, 완료 조건을 먼저 적는다.
6. 일반 비즈니스 로직은 backend service에서 처리하고 oRPC procedure로 노출한다.
7. 프론트엔드는 feature가 제공한 query-options와 mutation-options 조합만 사용한다.

## 위치

```text
src/features/{feature}/
  api/
    schemas.ts
    contract.ts
    client.ts
    query/
    mutation/
  server/
    router.ts
    service.ts
    ports.ts
    repository.ts
    adapters/
```

## server 규칙

1. oRPC producer는 `server/router.ts`에 둔다.
2. 업무 orchestration은 `server/service.ts`에 둔다.
3. DB, file, durable storage 접근은 `server/repository.ts`에 둔다.
4. repository interface는 `server/ports.ts`에 둔다.
5. 외부 upstream API 호출은 `server/adapters/{provider}/`에 둔다.
6. `src/app/server/**`만 feature server를 import한다.
7. UI, view, usecase는 feature server를 import하지 않는다.
8. query-options와 mutation-options는 oRPC procedure 호출을 감싼 public API로 둔다.

## 금지 사항

- API request/response 타입을 화면 컴포넌트 안에서만 선언하는 것
- 서버 내부 모델을 public API로 그대로 노출하는 것
- provider SDK를 앱 전역에서 직접 import해 이식성을 떨어뜨리는 것
- view나 usecase에서 scoring, ranking, eligibility 같은 업무 계산을 수행하는 것
- view나 usecase에서 upstream API 응답을 직접 정규화하는 것

## 동기화

- `docs/architecture/fullstack-app-baseline.md`
- `docs/rule/backend-business-logic-boundary.md`
- `docs/feature/{name}/`
- `src/features/{feature}/api`
- `src/features/{feature}/server`
