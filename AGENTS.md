<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

Build public pages as file-based route leaves inside a shared site frame, with route-specific metadata colocated in each leaf; this keeps navigation and page identity consistent.

load the homescreen glyph-card script only after hydration, because it defines browser-only custom elements that must stay outside the server-rendered module graph.

Keep product content and typed directory links in a browser-safe data module and render detail pages with a shared product presentation; this keeps capability wording and navigation consistent without connecting demo controls to live services.

Use trailing-underscore route filenames for standalone contact and device detail leaves; this preserves existing overview URLs without nesting detail content inside an overview.

Render the site footer through the halftone wordmark component, passing page links in as children and reading dot colors from theme tokens; this keeps the canvas effect router-free and on-palette.
