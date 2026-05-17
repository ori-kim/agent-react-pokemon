# 규칙: 프론트엔드 도메인 이름

## 목적

`service`, `resource`, `flow`, `feature`, `provider` 이름을 결정론적으로 정해 route, usecase, feature 경계를 흔들리지 않게 한다.

## 이름 기준

1. `service`는 사용자에게 보이는 상위 업무 영역 또는 URL의 첫 업무 segment다.
2. `resource`는 service 안에서 사용자가 다루는 주요 대상이다.
3. `flow`는 사용자가 수행하는 leaf 작업이다.
4. `feature`는 API contract와 server 구현을 소유하는 도메인 capability다.
5. `provider`는 외부 upstream API, infra, storage, auth, DB 같은 구현 공급자다.

## 결정 순서

1. URL이 있으면 `service`와 `resource`는 URL segment에서 가져온다.
2. URL이 없으면 화면 제목과 사용자 작업명에서 `service-resource-flow`를 만든다.
3. `feature`는 API contract 소유자를 기준으로 정한다.
4. 여러 화면이 같은 API contract를 쓰면 같은 `feature`를 쓴다.
5. 외부 시스템 이름은 `provider`로만 사용하고 `service`나 `feature` 이름으로 섞지 않는다.

## 예시

```text
src/views/billing/invoice/list-view.tsx
src/usecases/billing-invoice-list/
src/features/invoice/
src/features/invoice/server/adapters/stripe/
```

## 금지 사항

- `service`, `resource`, `feature`, `provider`를 같은 의미로 번갈아 쓰는 것
- upstream provider 이름을 leaf usecase 이름에 노출하는 것
- route segment 변경 없이 feature 이름을 따라 화면 폴더를 바꾸는 것
