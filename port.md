# local setup and deployment

## requirements

- a current bun release
- the repository checkout
- no environment variables or service credentials for the current public demo

the repository uses `bun.lock`. use bun so installs stay aligned with the committed lockfile.

## install and run

```sh
bun install --frozen-lockfile
bun run dev
```

the development server prints its local address when ready.

## test and build

```sh
bun run test
bun run build
bun run preview
```

`preview` serves the most recent production build locally. run `bun run build` again after changing source files.

## environment

the current public pages use sample content and make no database or authenticated api calls. no `.env` file is required. if client-visible configuration is added later, only values intended for browsers may use a `VITE_` prefix. never put a private key in a browser variable.

## deploy

the app is built as a tanstack start server-rendered site, with nitro configured for the cloudflare worker target. publish through the project's existing hosting workflow so the worker adapter and static assets are deployed together. the repository has no separate deployment command or required secrets today.

for a different host, keep the tanstack start server entry and choose a compatible server adapter. a static-only host is suitable only after confirming every route can be prerendered and that no server runtime is required.