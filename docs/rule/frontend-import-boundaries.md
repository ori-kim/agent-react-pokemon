# 규칙: 프론트엔드 import 경계

## 목적

계층 간 의존 방향을 고정해 route, 화면 flow, API contract, 공통 기반 코드가 서로 뒤엉키지 않게 한다.

## 적용 범위

- `src/app`
- `src/views`
- `src/usecases`
- `src/features`
- `src/shared`

## 허용 import

| Source | 허용 import |
| --- | --- |
| `src/app` UI adapter | `src/views`, `src/shared`, 같은 `src/app` 내부 |
| `src/app/server/**` | `src/features/*/api`, `src/features/*/server`, `src/shared/{package}/utils/network` |
| `src/views` | `src/usecases`, `src/shared` |
| `src/usecases/{leaf}` | `src/features`, `src/shared`, 같은 usecase 내부 |
| `src/features/{feature}` | `src/shared`, 같은 feature 내부 |
| `src/features/{consumer}/adapters/{provider}` | provider feature public API, `src/shared` |
| `src/shared` | 외부 라이브러리, 같은 shared 내부 |

## 금지 import

| Source | 금지 import |
| --- | --- |
| `src/app` UI adapter | `src/usecases`, `src/features/*/views`, feature UI/API 직접 호출 |
| `src/app/server/**` | `src/views`, `src/usecases`, UI component |
| `src/views` | `src/features`, `src/app`, 구현 폴더 생성 |
| `src/usecases/{leaf}` | `src/app`, `src/views`, 다른 usecase 내부 |
| `src/features/{feature}` | `src/app`, `src/views`, `src/usecases`, 다른 feature 내부 |
| `src/features/{consumer}/adapters/{provider}` | provider deep import, usecase, view, app |
| `src/shared` | `src/app`, `src/views`, `src/usecases`, `src/features` |

## 규칙

1. route 파일은 view만 import한다.
2. view는 route input 정규화와 usecase 배치만 한다.
3. usecase는 feature가 제공한 query-options, mutation-options, typed oRPC client wrapper만 사용한다.
4. usecase는 query key, fetcher, query-options, mutation-options를 새로 만들지 않는다.
5. usecase와 view는 일반 비즈니스 로직을 구현하지 않고 oRPC procedure output을 사용한다.
6. feature는 route segment나 page flow를 전제로 한 UI를 만들지 않는다.
7. shared는 서비스 도메인 이름이나 특정 API 응답 타입에 의존하지 않는다.
8. feature server는 `src/app/server/**`에서만 import한다.
9. shared와 feature UI의 effect 경계는 `docs/rule/react-component-composition.md`를 따른다.

## 검증

```bash
rg -n 'from "@/features/[^"]+/views' src/app src/views src/usecases
rg -n 'from "@/app|from "@/views' src/usecases src/features src/shared
rg -n 'from "@/usecases' src/usecases
```

## 동기화

- `docs/architecture/frontend-layer-boundaries.md`
- `docs/rule/backend-business-logic-boundary.md`
- `docs/workflow/frontend-screen-scaffold.md`
- `docs/rule/react-component-composition.md`
