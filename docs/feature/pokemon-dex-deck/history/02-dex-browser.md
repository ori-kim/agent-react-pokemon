# 변경 이력: 포켓몬 도감 브라우저

## 작업 일자

- 2026-05-17

## 변경 사항

- `codex/pokemon-dex-browser` 브랜치를 `codex/pokemon-api-contracts` 위에 만들었다.
- TanStack Start로 앱 runtime을 전환했다.
- Start Server Route에서 `/api/rpc/*`를 처리하는 oRPC Fetch handler를 추가했다.
- 브라우저용 포켓몬 catalog oRPC client wrapper를 추가했다.
- React Query provider를 app entry에 연결했다.
- `/pokemon` route, view, usecase panel을 추가했다.
- PokemonCn 방향의 parchment, scarlet, yellow accent 기반 도감 UI를 추가했다.
- 포켓몬 목록, 이름 검색, 상세, 타입, 기본 스탯, 특성, 진화 흐름을 렌더링한다.
- browser oRPC client의 기본 `/api/rpc` 경로를 현재 origin 기준 절대 URL로 해석하고, 기본 fetch를 `globalThis`에 bind하도록 수정했다.
- PokéAPI의 `ko` 이름을 우선 사용하도록 목록, 상세, 타입, 특성, 진화 체인 표시명을 backend에서 정규화한다.
- 도감 화면의 노출 문구를 한국어로 정리했다.
- `PokemonFeature`를 provider-only compound provider로 추가했다.
- 목록 summary data와 상세 detail data가 같은 feature leaf를 공유하도록 `ComposeFeature` 합성을 적용했다.
- 목록 panel과 상세 panel을 각각 `pokemon-dex-list`, `pokemon-dex-detail` usecase로 분리했다.
- partial compound 타입 생성 로직을 `shared/composition/utils/createCompoundFeature`로 승격했다.
- 포켓몬 compound provider, context, leaf, 테스트를 `components/pokemon/` 스코프 폴더로 정리했다.
- `shared/form/component`에 react-hook-form 기반 typed input wrapper를 추가했다.
- 포켓몬 도감 필터 form field를 feature component로 분리하고 usecase에서 합성했다.
- 포켓몬 목록에 한글 이름, 영문 이름, 번호 기반 현재 목록 필터를 추가했다.
- 포켓몬 목록에 localStorage 기반 북마크 토글과 북마크만 보기 필터를 추가했다.
- 상세 검색에서 한글 표시명 입력을 backend에서 포켓몬 영문 resource name으로 해석하도록 보강했다.
- 좌측 포켓몬 목록을 `useInfiniteQuery` 기반 무한스크롤 페이지네이션으로 전환했다.

## 결정

- `/pokemon`을 도감 브라우저 route로 둔다.
- 검색은 MVP에서 정확한 영문 이름 또는 ID detail 조회로 시작한다.
- 표시 언어는 한국어로 고정하고, 한국어 이름이 없는 경우에만 영문 이름으로 fallback한다.
- list는 24마리 단위 page로 가져오고, 좌측 목록 끝 sentinel에서 다음 page를 요청한다.
- usecase는 UI 상태만 관리하고, PokéAPI 호출과 응답 정규화는 oRPC procedure에 위임한다.
- feature leaf는 필요한 필드가 없는 partial data에서 타입 오류를 내도록 구성한다.
- compound leaf는 `data` 배열에 선언한 모델 필드만 component에서 읽도록 한다.
- form field는 shared의 도메인 없는 typed input과 feature의 도메인 라벨 조합으로 나누고, `useForm`과 localStorage sync는 usecase에서 처리한다.
- 한글 표시명 detail lookup은 frontend가 아니라 backend service에서 처리한다.

## 검증

- `bun run test -- src/features/pokemon-catalog/api/client.test.ts`
- `bun run ci`
- `bun run test -- src/shared/form/component/form-text-field.test.tsx src/usecases/pokemon-dex-list/filter-pokemon-list.test.ts src/usecases/pokemon-dex-list/pokemon-bookmarks.test.ts`
- `bun run test -- src/features/pokemon-catalog/api/query/pokemon-query-options.test.ts src/usecases/pokemon-dex-list/pokemon-list-pages.test.ts src/usecases/pokemon-dex-list/filter-pokemon-list.test.ts`
- `bun run dev:raw`
- `curl -X POST http://127.0.0.1:5190/api/rpc/list`
- `curl -X POST http://127.0.0.1:5190/api/rpc/detail`
- `curl http://127.0.0.1:5190/pokemon`
- `agent-browser`로 포켓몬 목록과 Bulbasaur 상세 렌더링을 확인했다.

## 남은 작업

- 타입 필터는 후속 도감 고도화에서 다룬다.
- 레벨 조정과 덱 담기는 `03-level-deck-builder`에서 구현한다.
