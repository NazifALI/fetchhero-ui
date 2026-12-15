# Copying approved changes to the live website

Only the FetchHero owner performs this step, in the main repository.

1. Review the design commit(s), preview, mobile layout, and changed behavior.
2. Apply the approved diff to the matching `frontend/` paths in
   `NazifALI/fetchhero`. Avoid copying the whole repository or deleting files.
3. Preserve the main repo's production environment, analytics, SEO, verified
   download setup, Azure delivery, and authentication configuration.
4. Run the main frontend's checks and deploy through its existing release flow.

## Initial baseline

Copied from `NazifALI/fetchhero` commit
`11f78f07e1dd3b051b276b0284451dd718297a9c`, using only tracked `frontend/`
files, with no main-repository Git history or environment files.

The preview-specific deltas are:

| Files | Treatment when copying back |
|---|---|
| `frontend/src/App.tsx`, `src/services/api.ts`, and public image paths in pages/layouts | Base-path compatibility using `import.meta.env.BASE_URL`; safe at `/` as well. Preserve these in the preview when bringing changes back from main. |
| `frontend/package.json`, `frontend/playwright.config.ts`, `frontend/README.md` | Preview scripts, test selection and local docs links; merge deliberately rather than overwriting the main repo's setup. |
| `frontend/vite.pages.config.ts`, `frontend/playwright.pages.config.ts`, `frontend/e2e/pages-preview.spec.ts`, `frontend/src/test/pages-preview.test.ts` | Preview-only tooling. Do not copy to production. |
| `.github/`, root docs/instructions and `.gitignore` | This repo only. |

`frontend/vite.config.ts`, `frontend/index.html` and
`frontend/public/` start unchanged from main. The Pages config disables
production analytics and adds noindex at build time; its workflow writes
preview `robots.txt` and `404.html` only into the build output.

There is no automatic upstream sync, shared deployment token, Azure workflow,
backend code, or production secret in this repository. The dev API URL is a
public address, not a credential.
