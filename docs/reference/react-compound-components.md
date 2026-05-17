# 참고: React compound component

## 확인 정보

- 확인일: 2026-05-17
- 목적: 이 프로젝트의 React component 합성 규칙을 작성할 때 참고한 외부 자료를 기록한다.

## 출처

- [Vercel Academy: Compound Components and Advanced Composition](https://vercel.com/academy/shadcn-ui/compound-components-and-advanced-composition)
- [TkDodo: Building Type-Safe Compound Components](https://tkdodo.eu/blog/building-type-safe-compound-components)
- [vercel-labs/json-render](https://github.com/vercel-labs/json-render)

## 요약

Vercel Academy 자료는 많은 props를 가진 단일 컴포넌트보다 책임이 나뉜 compound component가 API 명확성과 조합성을 높인다는 방향을 제시한다.

TkDodo 자료는 compound component를 타입 안전하게 구성하는 관점을 제공한다.

`json-render`는 UI 구조를 JSON render tree로 표현할 수 있는 방향성을 검토할 때 참고한다.

## 프로젝트 적용

- 기본 export는 named export를 우선한다.
- object namespace API는 선택 사항으로만 둔다.
- `*Feature`는 provider-only component로 둔다.
- DOM 렌더링은 `*Card`, `*Panel`, `*List`, `*View`, `*Button`처럼 목적이 명시된 component가 담당한다.
- UI는 필요할 때 `type`, `props`, `children` 구조로 설명 가능해야 한다.
