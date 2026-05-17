# 참고: PokemonCn 테마

## 출처

- 공식 사이트: `https://pokemoncn.dev/`
- Registry 예시: `https://pokemoncn.dev/components`
- GitHub: `https://github.com/matteomekhail/PokemonCn`
- 확인 날짜: 2026-05-17
- 관련 버전: shadcn registry item 기반

## 요약

PokemonCn은 포켓몬 세대별 UI를 web component로 재구성한 shadcn registry다. 따뜻한 parchment 배경, scarlet primary, electric yellow accent, pixel-era frame, crisp SVG shape, 포켓몬 타입별 색상 token을 핵심 분위기로 사용한다.

## 적용 결정

- 포켓몬 feature의 기본 테마 레퍼런스로 PokemonCn을 사용한다.
- Tailwind v4 token은 PokemonCn의 `--background`, `--primary`, `--accent`, `--type-*` 방향을 따른다.
- 도감 상세에는 `TypeBadge`, `StatHexagon`, `DialogueBox` 계열 표현을 우선 검토한다.
- 레벨/HP/능력치 표시는 `HpBar`, `XpBar`, `StatHexagon` 계열 표현을 우선 검토한다.
- 덱과 메뉴 조작에는 `MenuList`, `DialogueBox`, sprite-era selection cursor 패턴을 우선 검토한다.
- registry 설치나 생성 명령이 필요하면 npm/pnpm이 아니라 Bun 기준으로 실행한다.

## 적용하지 않을 내용

- PokemonCn의 copy나 demo layout을 그대로 복제하지 않는다.
- 전체 화면을 과도한 pixel-art 장식으로 채우지 않는다.
- 비즈니스 로직을 컴포넌트에 섞지 않는다.
- 외부 registry component가 프로젝트 계층 규칙을 깨면 local shared/feature component로 감싼다.

## 주의 사항

- PokemonCn 컴포넌트 예시는 `@/lib/utils` 경로를 사용하므로 이 프로젝트의 `src/shared` 경계에 맞게 조정한다.
- registry component 중 내부 state나 keyboard handling이 있는 primitive는 shared 예외 또는 usecase wrapper 경계를 확인한다.
- 타입 색상은 feature 도메인 token으로 유지하고, shared에는 포켓몬 도메인 색상을 직접 넣지 않는다.
- 실제 구현 시 브라우저 screenshot으로 모바일/데스크톱에서 sprite frame, 텍스트 overflow, 색 대비를 확인한다.

## 관련 문서

- `docs/feature/pokemon-dex-deck/README.md`
- `docs/rule/react-component-composition.md`
- `docs/rule/backend-business-logic-boundary.md`
- `docs/workflow/frontend-screen-scaffold.md`
