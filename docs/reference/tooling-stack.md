# 참고: tooling stack

## 확인 정보

- 확인일: 2026-05-17
- 목적: 현재 scaffold에서 사용하는 도구의 공식 출처를 기록한다.

## 출처

- [Biome linter plugins](https://biomejs.dev/linter/plugins/)
- [TanStack Start](https://tanstack.com/start/docs)
- [TanStack Start Server Routes](https://tanstack.com/start/latest/docs/framework/react/api-routes)
- [oRPC TanStack Start Adapter](https://orpc.dev/docs/adapters/tanstack-start)
- [Vitest](https://vitest.dev/)
- [React Doctor](https://github.com/millionco/react-doctor)
- [shadcn/ui Vite installation](https://ui.shadcn.com/docs/installation/vite)
- [Base UI React installation](https://base-ui.com/react/overview/quick-start)
- [portless CLI](https://www.npmjs.com/package/portless)

## 결정

- 패키지 매니저와 실행은 Bun을 사용한다.
- 앱 runtime은 TanStack Start를 사용한다.
- Router는 TanStack Router를 사용한다.
- oRPC 서버는 TanStack Start Server Route에서 Fetch API handler로 연결한다.
- 테스트 러너는 Vitest를 사용한다.
- `bun run typecheck`는 앱 코드와 테스트 코드를 모두 검증한다.
- Formatter와 기본 lint는 Biome를 사용한다.
- React 전용 진단은 React Doctor를 사용하고, `bun run lint`와 `bun run ci`에 포함한다.
- Tailwind v4는 Vite plugin으로 연결한다.
- shadcn/ui는 `shared/shadcn/component`와 `shared/shadcn/utils` alias를 따른다.
- shadcn/ui 기본 registry component는 모두 `src/shared/shadcn/component`에 생성한다.
- Base UI는 accessibility primitive와 custom interaction 하위 레이어로 사용한다.
- 프로젝트 전용 결정성 검증은 `tools/checks/*.ts`로 보강한다.
- 로컬 미리보기는 `agent-react.localhost` 고정 도메인을 사용한다.
