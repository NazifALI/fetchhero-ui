# FetchHero Frontend

React 19, Vite and TypeScript marketing site and account/usage portal. It provides early-access capture, registration/login, OAuth callbacks and usage/quota visibility; billing UI remains groundwork.

The web app is not a browser document manager. Document processing and retrieval belong to the native application.

| Path | Purpose |
|---|---|
| `src/pages/`, `src/components/` | Routes, UI and layouts |
| `src/services/`, `src/types/` | Shared API client and typed contracts |
| `src/stores/` | Auth/global state |
| `src/test/`, `e2e/` | Vitest setup and Playwright flows |
| `public/` | Published static assets, including public product `llms.txt` |

## Documentation

- [Designing with Claude](../README.md)
- [Local development and checks](../docs/development.md)
- [Handoff to the live website](../docs/handoff.md)
- [Working contract](../CLAUDE.md)

This copy publishes only to GitHub Pages and uses the existing FetchHero dev
backend. Public product material is separate from assistant instructions.
