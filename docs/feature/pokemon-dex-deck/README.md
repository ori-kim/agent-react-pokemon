# 기능: 포켓몬 도감과 레벨 덱 랭킹

## 상태

- 상태: 구현 중
- 담당: Codex
- 관련 단계 문서:
  - `docs/feature/pokemon-dex-deck/step/01-pokemon-api-contracts.md`
  - `docs/feature/pokemon-dex-deck/step/02-dex-browser.md`
  - `docs/feature/pokemon-dex-deck/step/03-level-deck-builder.md`
  - `docs/feature/pokemon-dex-deck/step/04-ranking-system.md`
- 관련 이력 문서:
  - `docs/feature/pokemon-dex-deck/history/01-api-contracts.md`
  - `docs/feature/pokemon-dex-deck/history/02-dex-browser.md`

## 목적

키 없는 PokéAPI만 사용해 여러 feature가 합성되는 실제 화면을 만든다. 첫 MVP는 도감 중심 흐름으로 시작해 포켓몬 검색, 능력치 요약, 레벨 설정, 포켓몬 기반 덱 구성, 덱 랭킹으로 이어지는 사용 경험을 검증한다. 일반 비즈니스 로직은 backend oRPC procedure에서 처리하고, 프론트엔드는 queryOptions 조합과 UI/client state만 관리한다.

## 사용자 흐름

1. 사용자는 첫 화면에서 포켓몬을 검색하거나 타입별 목록을 훑는다.
2. 사용자는 포켓몬을 선택해 기본 스탯, 타입, 이미지, 진화 흐름, 간략 능력치를 본다.
3. 사용자는 선택한 포켓몬의 레벨을 조정하고 덱 후보에 담는다.
4. 시스템은 포켓몬 기본 스탯, 레벨, 진화 단계, 타입 구성을 바탕으로 덱 점수를 계산한다.
5. 사용자는 덱 내 포켓몬 순위와 전체 덱 랭킹 요약을 확인한다.

## Feature 경계

- `pokemon-catalog`: PokéAPI 목록, 상세, 타입, 스탯 모델.
- `pokemon-growth`: species, evolution-chain, growth-rate 기반 성장 모델.
- `pokemon-level`: 포켓몬 레벨, 레벨별 능력치, 성장 곡선 procedure.
- `pokemon-deck`: 포켓몬 기반 덱 선택, 슬롯, local persistence.
- `pokemon-ranking`: 포켓몬 스탯, 레벨, 진화, 타입 구성을 조합한 backend 점수 procedure.

## API 계약

- 입력 schema:
  - 포켓몬 검색어, 타입 필터, 선택 포켓몬 id 또는 name
  - 포켓몬 레벨, 덱 slot, 덱 포켓몬 id 목록
- 출력 schema:
  - 포켓몬 목록 item, 포켓몬 상세, 성장 흐름, 레벨 능력치, 덱 요약, 랭킹 item
- 오류 shape:
  - `kind`, `message`, `retryable`, `source`를 포함한 feature 단위 오류 모델
- 권한 또는 세션 요구사항:
  - 인증 없음
  - API key 없음
  - 덱 저장은 브라우저 localStorage만 사용하되 덱 점수 계산은 backend procedure에 위임

## 상태와 데이터

- 필요한 클라이언트 상태:
  - 검색어, 타입 필터, 선택 포켓몬, 포켓몬별 레벨, 덱 슬롯 목록
- 필요한 서버 상태:
  - 저장 상태는 없음
  - PokéAPI 조회, 응답 정규화, 레벨 능력치, 덱 요약, 랭킹 계산 procedure 필요
- procedure output에서 표시 가능한 값:
  - 총 스탯, 타입 구성 요약, 진화 단계, 레벨 보정 능력치, 덱 점수
- 저장하거나 복원해야 하는 값:
  - 덱 포켓몬 id와 레벨 목록
  - 최근 선택 포켓몬

## UI 기준

- 테마 레퍼런스: `docs/reference/pokemoncn-theme-reference.md`
- 기본 방향: PokemonCn의 포켓몬 sprite-era UI, parchment 배경, scarlet primary, electric yellow accent, 타입별 색상 token을 따른다.
- shadcn/ui 컴포넌트: 버튼, 입력, 탭, 카드, 배지, 스켈레톤
- PokemonCn 후보 컴포넌트: `TypeBadge`, `StatHexagon`, `HpBar`, `DialogueBox`, `MenuList`, `AreaBanner`
- Base UI primitive: 탭, 다이얼로그 또는 팝오버가 필요할 때 사용
- Tailwind token 또는 variant: 타입 색상은 도메인 토큰으로 제한하고 전체 화면은 단색 팔레트에 갇히지 않게 구성
- 접근성 고려:
  - 검색 입력 label 제공
  - 덱 추가, 제거, 레벨 조정 control에 포켓몬 이름 포함
  - 로딩, empty, error 상태를 section 단위로 제공

## 완료 조건

- 사용자 기준 완료 조건:
  - 포켓몬을 검색하고 상세와 진화 흐름을 볼 수 있다.
  - 포켓몬 레벨을 조정하고 덱 후보에 담을 수 있다.
  - 덱 구성 기반 점수와 랭킹을 볼 수 있다.
- API 계약 기준 완료 조건:
  - PokéAPI 응답을 backend service에서 feature schema로 정규화한다.
  - 포켓몬, 타입, 특성 표시명은 PokéAPI의 한국어 이름을 우선 사용한다.
  - 레벨, 덱, 랭킹은 backend oRPC procedure output으로 제공한다.
- 구현 기준 완료 조건:
  - app, view, usecase, feature, shared 계층 import 경계를 지킨다.
  - feature root는 provider-only `*Feature`로 둔다.
  - 반복 도메인 UI만 feature component로 승격한다.
  - view와 usecase에는 랭킹 점수, 레벨 능력치, 타입 보정 계산을 두지 않는다.
- 문서/검증 기준 완료 조건:
  - 각 step 완료 후 history를 기록한다.
  - `bun run ci`를 통과한다.
  - 브라우저에서 주요 화면 상태를 확인한다.

## 결정 기록

- 도감 브라우저 화면은 `/pokemon` route로 둔다.
- 덱 슬롯 수는 PokéAPI 기반 MVP에서 최대 3마리로 시작한다.
- 레벨 범위는 포켓몬 문법에 맞춰 1~100으로 둔다.
- 첫 랭킹 점수 산식은 backend service의 레벨 보정 총 스탯으로 시작한다.
