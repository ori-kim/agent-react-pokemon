# 참고: tooling stack

## 확인 정보

- 확인일: 2026-05-17
- 목적: 현재 scaffold에서 사용하는 도구의 공식 출처를 기록한다.

## 출처

- [Biome linter plugins](https://biomejs.dev/linter/plugins/)
- [TanStack Router with Vite](https://tanstack.com/router/latest/docs/framework/react/installation/with-vite)
- [shadcn/ui Vite installation](https://ui.shadcn.com/docs/installation/vite)
- [Base UI React installation](https://base-ui.com/react/overview/quick-start)
- [portless CLI](https://www.npmjs.com/package/portless)

## 결정

- 패키지 매니저와 실행은 Bun을 사용한다.
- Router는 TanStack Router를 사용한다.
- Formatter와 기본 lint는 Biome를 사용한다.
- Tailwind v4는 Vite plugin으로 연결한다.
- shadcn/ui는 `shared/shadcn/component`와 `shared/shadcn/utils` alias를 따른다.
- shadcn/ui 기본 registry component는 모두 `src/shared/shadcn/component`에 생성한다.
- Base UI는 accessibility primitive와 custom interaction 하위 레이어로 사용한다.
- 프로젝트 전용 결정성 검증은 `tools/checks/*.ts`로 보강한다.
- 로컬 미리보기는 `agent-react.localhost` 고정 도메인을 사용한다.
