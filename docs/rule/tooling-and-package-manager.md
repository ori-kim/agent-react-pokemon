# 규칙: 툴링과 패키지 매니저

## 목적

이 저장소는 JavaScript와 TypeScript 작업의 실행 경로를 Bun으로 통일한다. 에이전트가 서로 다른 패키지 매니저를 섞어 lockfile과 명령 체계를 흐트러뜨리지 않게 한다.

## 적용 범위

- 루트 workspace 설정
- 앱과 패키지 scaffold
- 의존성 추가, 제거, 업데이트
- 테스트, 빌드, 개발 서버, 코드 생성 명령

## 규칙

1. JavaScript와 TypeScript 작업은 Bun을 기본 런타임과 패키지 매니저로 사용한다.
2. 의존성 설치는 `bun install`과 `bun add`를 사용한다.
3. 스크립트 실행은 `bun run <script>`, 테스트는 `bun test` 또는 repo script를 사용한다.
4. 일회성 패키지 실행은 `bunx`를 사용한다.
5. npm, pnpm, yarn lockfile이나 패키지 매니저 메타데이터를 새로 만들지 않는다.
6. 프로젝트가 의도적으로 다른 툴체인을 도입해야 하면 먼저 `docs/rule/`에 결정 이유와 적용 범위를 남긴다.

## 금지 사항

- `npm install`, `pnpm install`, `yarn install`, `npx`를 기본 경로로 사용하는 것
- `package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`을 새로 추가하는 것
- scaffold 명령이 자동으로 다른 lockfile을 만들었는데 검토 없이 그대로 두는 것

## 동기화

- `AGENTS.md`
- `package.json`
- `bun.lock`
- CI 설정
- scaffold 절차 문서
