# Next.js + Redux Toolkit starter

[![CI](https://github.com/hanifrev/nextjs-redux-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/hanifrev/nextjs-redux-starter/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A Next.js 16 App Router template with TypeScript, Redux Toolkit, RTK Query and Tailwind CSS 4, set up so Redux is safe to use with server rendering.

**Live demo:** https://nextjs-redux-starter-hanifrev.vercel.app/

## Why this exists

Redux and the App Router don't fit together out of the box. Server components can't use hooks, and the usual Redux setup (one store exported from a module) is unsafe on a server that renders many users' requests in the same process. Every new project ended up redoing the same wiring, so this template does it once, with tests that prove it works.

## What's in it

|           |                                                                 |
| --------- | --------------------------------------------------------------- |
| Framework | Next.js 16 (App Router), React 19                               |
| State     | Redux Toolkit 2, React Redux 9, typed hooks                     |
| Data      | RTK Query on the client, a typed `fetcher` on the server        |
| Styling   | Tailwind CSS 4, design tokens in CSS                            |
| Quality   | Vitest, Testing Library, ESLint 10, Prettier, TypeScript strict |
| CI        | GitHub Actions: lint, typecheck, test, build                    |

## Key decisions

**1. A store per request, not one shared store.**
Version 1 exported a single `store` from a module. On the server, a module is loaded once and shared by every request, so one visitor's state could show up in another visitor's page. Now [`makeStore()`](src/lib/store.ts) is a factory, and [`StoreProvider`](src/lib/Provider/StoreProvider.tsx) creates the store once per mount with a `useState` initializer: one per request on the server, one per tab in the browser. [`store.test.ts`](src/lib/store.test.ts) checks that two stores never share state.
Tradeoff: code outside React can't import the store directly. Pass `dispatch` in, or use [`useAppStore`](src/lib/hooks.ts).

**2. Server components fetch; client components use RTK Query.**
[`page.tsx`](src/app/page.tsx) is a server component that calls the upstream API with [`fetcher`](src/common/utils/fetcher.ts) and caches it for an hour. Interactive parts like [`UsersList`](src/modules/ExampleClientComponent/components/UsersList.tsx) use RTK Query, which handles loading, errors, caching and refetching on focus.
Tradeoff: the same data can be fetched twice. In a real app, fetch it once on the server, or pass the result in as props.

**3. The browser calls this app's own `/api` route, not the upstream API.**
RTK Query's base URL is the relative `/api` ([`api.ts`](src/lib/services/api.ts)), and [`/api/users`](src/app/api/users/route.ts) proxies the upstream call. API keys stay on the server, there's no CORS setup, and the client needs no environment variables. If the upstream API fails, the route returns a 502 with a message instead of crashing.

**4. Typed hooks, declared once.**
[`hooks.ts`](src/lib/hooks.ts) uses `.withTypes()`, so components call `useAppSelector((s) => s.counter.value)` with no `RootState` imports or casts.

**5. Design tokens live in CSS.**
Tailwind 4 has no `tailwind.config.ts`. The color scale (`bg-default-primary`, `text-default-error-60` and so on) is defined in an `@theme` block in [`globals.css`](src/styles/globals.css), so the same tokens are available as plain CSS variables.

## Tests

```bash
pnpm test        # run once
pnpm test:watch  # watch mode
```

11 tests across five files:

- [`counterSlice.test.ts`](src/lib/features/counterSlice.test.ts): reducer logic
- [`store.test.ts`](src/lib/store.test.ts): each store is isolated, and preloaded state works
- [`fetcher.test.ts`](src/common/utils/fetcher.test.ts): URL building, the JSON body, errors on non-2xx responses
- [`Counter.test.tsx`](src/modules/ExampleClientComponent/components/Counter.test.tsx): clicks update both the store and the screen
- [`UsersList.test.tsx`](src/modules/ExampleClientComponent/components/UsersList.test.tsx): RTK Query loading, success and error states, with `fetch` mocked

[`renderWithStore`](src/test/renderWithStore.tsx) gives every test a fresh store, the same way every request gets one.

## Getting started

Requires Node 20.9 or later (see `.nvmrc`) and pnpm.

```bash
pnpm create next-app -e https://github.com/hanifrev/nextjs-redux-starter my-app
cd my-app
cp .env.example .env   # optional: the defaults point at JSONPlaceholder
pnpm dev
```

Or click **Use this template** on GitHub. Then open http://localhost:3000.

| Script                      | What it does                |
| --------------------------- | --------------------------- |
| `pnpm dev`                  | Dev server                  |
| `pnpm build` / `pnpm start` | Production build and server |
| `pnpm lint`                 | ESLint                      |
| `pnpm typecheck`            | TypeScript, no emit         |
| `pnpm test`                 | Vitest                      |
| `pnpm format`               | Prettier                    |

## Folder structure

```
src/
  app/        routes, layouts and API route handlers
  common/     shared components, types and utilities (Button, fetcher)
  lib/        Redux: store factory, typed hooks, provider, slices, RTK Query services
  modules/    feature folders: each one's components and logic stay together
  styles/     global CSS and Tailwind theme tokens
  test/       test setup and helpers
```

- **common** holds code any feature can use. Nothing in it knows about a specific feature.
- **modules** holds one folder per feature. Code in a module is built for that feature and isn't meant to be reused elsewhere.
- **lib** holds all the Redux setup. Add new slices under `lib/features` and new APIs under `lib/services`.

## What's next

- Server-side hydration example: fetch on the server and pass the result into `makeStore` as `preloadedState`
- A Playwright smoke test against the production build
- A form example using RTK Query mutations

## License

[MIT](LICENSE)
