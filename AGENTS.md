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

## Project rules

- All demo content lives in `src/data/sample.ts`; pages import from it. Why: one place to swap for real storage later.
- Shared page building blocks (PageHeader, Panel, StatCard, CheckRow, BarChart, ProgressRing) live in `src/components/onehome/bits.tsx`; reuse them for new sections. Why: consistent look.
- Navigation entries are defined once in `src/data/nav.ts` and used by the sidebar and dashboard. Why: single source for sections.
- Charts are plain CSS/SVG, not a chart library. Why: renders identically on server and browser.
- Any screen showing sample or not-yet-connected features must say so visibly (SampleBadge / notice). Why: user requirement not to imply working storage, reminders, AI or medical advice.
- Every signed-in page lives under `src/routes/_authenticated/`; its `route.tsx` is the only login gate and holds the app shell (sidebar, header, footer). Public pages are `/auth` (log in) and `/signup`. Why: one gate, no per-page checks, and auth pages render without the sidebar.
- Sections with real saved data keep their rules (schema, categories, counting) in `src/lib/<section>.ts` and their database calls in `src/lib/<section>-data.ts`, called from the browser as the signed-in person under row-level security and read through TanStack Query keyed by the account id; such pages pass `sample={false}` to PageHeader and are listed in `savedSections` in the gate layout. Why: per-user data stays private, and sample labels only appear where content is sample.
- The signed-in person is read from the gate's route context (`account`), never from sample data. Sign-in form rules and error wording live in `src/lib/auth-forms.ts`. Why: one source for who is logged in and for validation.
