# Source Layers

소스 코드는 `docs/architecture/frontend-layer-boundaries.md`의 계층 경계를 따른다.

- `app`: framework route adapter
- `views`: route input normalization and page composition
- `usecases`: leaf user flow vertical slices
- `features`: domain contracts, models, repeated domain UI/util
- `shared`: domain-free foundations
