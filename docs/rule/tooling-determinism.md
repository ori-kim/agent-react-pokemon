# 규칙: 도구 기반 결정성

## 목적

에이전트는 무엇을 만들지 결정하고, 반복 가능한 코드 모양은 lint, typecheck, scaffold script, test가 강제하게 한다.

## 강제 계층

| 규칙 | 강제 수단 |
| --- | --- |
| import boundary | `tools/checks/check-architecture.ts` |
| 문서 300줄 제한 | `tools/checks/check-doc-lines.ts` |
| formatter와 기본 lint | Biome |
| React 전용 진단 | React Doctor |
| Object.assign namespace API 금지 | Biome GritQL plugin |
| `*Feature` provider-only | `tools/checks/check-architecture.ts` |
| shared/feature UI effect 금지 | `tools/checks/check-architecture.ts` |
| shadcn registry primitive 예외 | `biome.json` override, `tools/checks/check-architecture.ts` |
| 타입 엄격성 | TypeScript strict options |
| feature/usecase 기본 골조 | `tools/generators/scaffold-feature.ts` |
| 최종 검증 | `bun run ci` |

## 원칙

1. 문서에만 있는 규칙은 가능한 한 lint, typecheck, script, test 중 하나로 이동한다.
2. 에이전트는 feature, model, flow 같은 목적을 입력한다.
3. 폴더, 파일, export, provider shape는 scaffold script가 만든다.
4. 도구가 잡을 수 없는 판단만 코드 리뷰나 문서에 남긴다.
5. 커스텀 검증은 `bun run ci`에 포함한다.

`src/shared/shadcn/component/**`는 외부 registry에서 생성한 UI primitive로 취급한다. 이 경로는 Biome lint와
shared effect 금지 검증을 적용하지 않고, formatter와 TypeScript 검증으로 통합 상태를 확인한다.

## Biome custom plugin

Biome는 GritQL 기반 plugin으로 JavaScript와 CSS 패턴을 진단할 수 있다.

이 프로젝트에서는 Biome plugin을 AST 패턴 진단에 사용하고, React 특화 진단은 React Doctor로 실행한다.
React Doctor는 warning을 리포트로 남기고 `error` 등급부터 CI 실패로 처리한다.
경로 기반 계층 규칙은 Bun script로 검증한다.

## 관련 문서

- `docs/rule/react-component-composition.md`
- `docs/rule/frontend-import-boundaries.md`
- `docs/workflow/frontend-screen-scaffold.md`
