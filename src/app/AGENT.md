# app

TanStack Start app adapter 계층이다. route, app shell, router adapter, HTTP adapter처럼 framework 결정적인 코드를 둔다.

UI adapter는 `src/views`와 `src/shared`만 import한다.

`src/app/server/**`는 HTTP adapter로 취급하며 UI component, view, usecase를 import하지 않는다.
