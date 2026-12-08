# routes

tanstack start uses file-based routing. every `.tsx` file in this directory
defines a route. do not create `src/pages/`, `src/routes/_app/index.tsx`, or
`app/layout.tsx`. the only root layout is `src/routes/__root.tsx`.

## conventions

| File | URL |
| --- | --- |
| `index.tsx` | `/` |
| `about.tsx` | `/about` |
| `users/index.tsx` | `/users` |
| `users/$id.tsx` | `/users/:id` (dynamic, bare `$`, no curly braces) |
| `posts/{-$category}.tsx` | `/posts/:category?` (optional segment) |
| `files/$.tsx` | `/files/*` (splat, read via `_splat` param, never `*`) |
| `_layout.tsx` | layout route (renders children via `<Outlet />`) |
| `__root.tsx` | app shell that wraps every page; preserve `<Outlet />` |

`routeTree.gen.ts` is auto-generated. do not edit it by hand.
