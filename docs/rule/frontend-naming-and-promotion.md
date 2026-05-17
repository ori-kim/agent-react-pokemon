# 규칙: 프론트엔드 이름과 승격

## 목적

파일 이름, public export, 반복 코드 승격 기준을 고정해 계층이 커져도 탐색과 리뷰가 쉬운 구조를 유지한다.

## 적용 범위

- 프론트엔드 파일과 폴더 이름
- React component 이름
- usecase public API
- 반복 코드 승격

## 이름 규칙

1. 파일과 폴더는 kebab-case만 사용한다.
2. React component 함수명은 PascalCase를 사용한다.
3. default export보다 named export를 우선한다.
4. usecase 이름은 전역에서 유일해야 한다.
5. leaf usecase는 `{service}-{resource}-{flow}` 형태를 기본으로 한다.
6. view 파일은 `{flow}-view.tsx` 형태를 기본으로 한다.
7. 테스트 파일은 대상 파일과 같은 디렉토리에 `{target}.test.ts` 또는 `{target}.test.tsx`로 둔다.
8. `index.ts`는 public export만 담고 내부 구현을 넓게 열지 않는다.
9. component suffix와 compound component 규칙은 `docs/rule/react-component-composition.md`를 따른다.

## usecase 구성

```text
src/usecases/{leaf-usecase}/
  index.ts
  {leaf-usecase}-panel.tsx
  workflow.ts
  components/
  constants/
  hooks/
  schemas/
  stores/
  utils/
```

## 반복 코드 승격

| 반복 위치 | 3번째 발생 시 승격 위치 |
| --- | --- |
| 같은 usecase 내부 | 해당 usecase의 내부 폴더 |
| 여러 usecase | 관련 `features/{feature}` |
| 여러 feature | `shared` |
| shared 내부 | shared 안에서 더 작은 단위로 분리 |

## 규칙

1. 1회 사용 코드는 usecase 내부에 둔다.
2. 2회 반복은 복사할 수 있다.
3. 3회 반복부터 승격한다.
4. 승격할 때는 최소 public API만 올린다.
5. query-options, mutation-options, query key, fetcher는 반복 횟수와 무관하게 feature API contract에 둔다.

## 금지 사항

- 단일 usecase 전용 UI를 feature component로 올리는 것
- 범용 만능 컴포넌트를 먼저 만들고 usecase를 끼워 맞추는 것
- `index.ts`에서 private component와 내부 util을 넓게 export하는 것

## 동기화

- `docs/rule/react-component-composition.md`
