# 참고: PokéAPI 공개 사용 기준

## 확인일

- 2026-05-17

## 대상 API

- PokéAPI REST: `https://pokeapi.co/api/v2`
- PokéAPI GraphQL: `https://graphql.pokeapi.co/v1beta2`

## 결정

- MVP는 PokéAPI REST만 사용한다.
- PokéAPI GraphQL은 `100 calls/hour/IP` 제한이 있어 이번 MVP에서는 제외한다.
- Pokémon TCG API는 사용하지 않는다.
- API key가 필요한 API는 이번 feature 범위에서 제외한다.

## 사용 전략

- PokéAPI 포켓몬 목록은 `pokemon?limit=2000`을 1회 호출하고 클라이언트 캐시에 둔다.
- 포켓몬 상세, species, evolution-chain은 상세 진입 시 호출한다.
- 레벨, 덱, 랭킹은 PokéAPI 원천 데이터에서 파생한 클라이언트 모델로 계산한다.
- 같은 포켓몬 상세와 진화 응답은 캐시해서 중복 호출을 피한다.
- GraphQL aggregate query가 편하더라도 MVP에서는 REST 호출 조합으로 제한한다.

## 확인 근거

- PokéAPI REST 문서: 인증 없음, REST rate limiting 제거, fair use와 local cache 권장.
- PokéAPI GraphQL 문서: beta endpoint는 `100 calls/hour/IP` 제한.
