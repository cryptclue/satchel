# how agentry works

## route structure

the public site uses file-based routes in `src/routes`. `/` is the home page. `/contact`, `/device`, `/idkit`, and `/finance` each have their own route file, page metadata, and content. `src/components/agentry-frame.tsx` provides shared navigation, the page frame, and the footer.

## rendering and navigation

tanstack start renders the public routes and provides browser navigation between them. the root route in `src/routes/__root.tsx` loads the shared stylesheet and renders the matched page. `src/router.tsx` creates a query client per request so server-rendered requests do not share cached state.

## visual system

`src/styles.css` defines the semantic design tokens and page styles. the dark theme uses catppuccin mocha colors. page components use those tokens instead of choosing independent colors.

## interactive glyph card

the home page renders the glyph-card-black custom element. after the page hydrates, it reads the shared theme colors and loads the locally served script from `public/vendor/glyph-card-black.js`. the script animates a canvas and responds to pointer movement. it is not loaded during server rendering. its metalforge attribution and bundled font notices remain beside the script in `public/vendor`.

## current data flow

the public routes use sample content written in their route files. there is no database, sign-in flow, storage service, or live phone or computer provisioning. the sample agent and device screens are visual examples, not connected services.

## server boundary

`src/server.ts` delegates requests to the tanstack start server entry and converts selected server-rendering failures into an error page. nitro builds for the cloudflare worker target. no business data is read or changed by this server wrapper.