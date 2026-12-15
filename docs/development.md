# Local development

Use Node.js 24 LTS and npm. No backend checkout or credentials are required.

```bash
cd frontend
npm ci
npm run dev -- --host 127.0.0.1
```

Open http://localhost:5173. The Vite proxy forwards API calls to the FetchHero
dev backend; local `.env.development` is unnecessary. The public endpoint is
configured by the npm `dev` script. Any API submissions write real dev data.

```bash
npm run lint
npm run test:run
npm run build
npm run build:pages
npm run preview:pages -- --host 127.0.0.1
```

Open http://localhost:4173/fetchhero-ui/ for the Pages build. It uses the dev
API directly and applies the same preview protections as the published site.
The dev CORS allowlist permits the published Pages origin, not local preview
port 4173; use `npm run dev` for local live-API form work.

For browser checks:

```bash
npx playwright install chromium
npm run test:e2e
npm run test:e2e:pages
```

The standard Vite config is retained from the main frontend.
`vite.pages.config.ts` layers on the repository base path, fixed dev API,
disabled download availability, and HTML preview protections. The workflow
adds `404.html` so direct React Router links render on GitHub Pages. GitHub
still returns HTTP 404 for deep links, even though the app renders normally.

Do not add a custom domain or `CNAME`: fetchhero.ai remains owned by the main
repository's release process.
