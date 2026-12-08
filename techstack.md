# technology choices

## application framework

the site uses react 19 with tanstack start and tanstack router. file-based routes keep each public page and its metadata together. server rendering provides the initial page, while router navigation avoids full reloads between pages.

## styling and interface

tailwind css 4 is configured through `src/styles.css`. semantic css variables keep the catppuccin mocha palette consistent. radix ui and shadcn patterns provide accessible interface primitives, and lucide supplies the app's interface icons.

## browser animation

the glyph-card-black effect is kept as a local vendor asset rather than pulled from a remote script. it loads after hydration because it uses browser-only custom elements, canvas, and pointer events. its bundled fonts use the sil open font license; see `public/vendor/third-party-notices.txt`.

## server and deployment

nitro targets cloudflare workers through the existing tanstack start vite configuration. `src/server.ts` is a fetch-handler wrapper around the framework server entry. browser code uses web standards, while server-only code must remain compatible with the worker runtime.

## dependencies and testing

the repository uses bun and commits `bun.lock`. vitest runs the route-matching tests in jsdom. no database or authentication package is currently connected.

## tradeoffs

the project keeps its current public demo simple: routes and sample records are local, so there is no account setup or persistent user data yet. adding real agent ownership will require an explicit backend and privacy model before sample values are treated as live services.