# FetchHero UI working contract

## Scope and publishing

- Work only in `NazifALI/fetchhero-ui`, the public website design workspace.
- The complete website source is in `frontend/`, matching the main FetchHero
  repository. Preserve that layout, React/TypeScript/Tailwind stack, shared
  components, and existing behavior so reviewed changes are easy to copy back.
- Do not access or modify the main repository or deploy to fetchhero.ai.
- Pushes to `main` publish the preview through GitHub Pages. Do not commit or
  push unless the person asks. Explain failures plainly; never claim a change
  is published until the workflow succeeds.
- This public repo must never contain secrets, `.env` files, customer data,
  internal documents, or tokens. Vite variables are public in browser bundles.
- Do not change `.github/workflows/`, `frontend/vite.pages.config.ts`, backend
  endpoints, authentication, billing behavior, or deployment settings without
  explicit owner approval.

## Product and design

- FetchHero is a local-first macOS document indexing/search app and MCP server
  for approved AI assistants. Apple silicon is the supported platform.
- Keep document discovery, parsing, OCR, embeddings and search on-device.
  The website is marketing and an account/usage portal, not a document uploader
  or a browser document manager.
- Optional cloud inference and connected assistants can send local excerpts
  to their providers. Never claim that all inference stays local.
- Do not add a chat-first dashboard, backend features, or public sign-in links
  as part of a design-only request.
- Reuse `frontend/src/index.css` tokens and existing components. The current
  implementation is the source of truth when older marketing copy disagrees
  with these product boundaries.
- Brand: Albert Sans; navy `#1e2840` headings; orange `#fb923c` to amber
  `#fbbf24` primary buttons; orange-to-sky `#0ea5e9` italic emphasis with `px-1`;
  rounded cards and warm, light backgrounds.
- Preserve responsive layouts, keyboard access, readable contrast and reduced
  motion behavior. Use existing Reveal/useReveal patterns.

## Implementation and checks

- Read relevant implementation and tests before editing. Keep changes focused.
  Preserve unrelated work and TypeScript strictness; no `any`.
- Reuse the Axios client in `src/services/api.ts` and typed API contracts.
  Forms hit the real **dev** backend. Do not add mocks that pretend to save.
- Preserve `import.meta.env.BASE_URL` for public assets and router basename:
  Pages serves this project under `/fetchhero-ui/`, not the domain root.
  Use React Router `Link` for internal navigation.
- Keep production analytics out of previews and preserve the preview noindex
  behavior. Do not add tracking services without approval.
- From `frontend/`, run `npm ci` on first setup, then `npm run lint`,
  `npm run test:run`, `npm run build`, and `npm run build:pages`.
  Run affected Playwright flows for browser interactions, and
  `npm run test:e2e:pages` for Pages routing/assets.
- Add focused regression tests for changed behavior. Fix errors caused by the
  change; do not silently bypass checks or broaden into unrelated cleanup.
- Summarize the visible change in plain language and provide the preview link
  only after publication succeeds. Use `docs/handoff.md` for owner handoff.
