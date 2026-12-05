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

## Portfolio conventions
- Keep the existing TanStack Start file router and one leaf route per page; this preserves Lovable hosting compatibility instead of introducing a second router.
- All user-facing strings, including accessibility and metadata, belong in src/i18n/en.ts, ru.ts, and kk.ts; components consume the language context to keep translations consistent.
- Keep the application frontend-only; contact validation creates a mailto draft and never stores form data or sends requests.
- Uploaded photos use optimized JPEGs through CDN asset pointers in src/assets/images; this preserves supplied filenames without checking binaries into the repository.
- Use src/styles.css semantic tokens and shared design controls; reduced-motion and keyboard accessibility are acceptance criteria.
- Never add secrets, private personal data, fabricated achievements, or unsupplied photographs.
- Run bunx vitest run --maxWorkers=2 for tests. Commands: bun run dev, bun run build, bun run test.
- Acceptance: five pages, persistent language choice without changing page, all five supplied project links, working technology filters, keyboard gallery, validated mailto form, and no horizontal overflow at 360px.

- About uses shared alternating story rows and SVG illustrations; the journey is a separate module rendered only on Contact to prevent plans appearing on About.
- Music is an artist selector linking to Spotify searches, never an audio simulator; the optional public playlist iframe is configured in src/config.ts and omitted when empty.
