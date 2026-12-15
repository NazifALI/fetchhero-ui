# FetchHero website design studio

**Preview:** https://nazifali.github.io/fetchhero-ui/

This is the public workspace for designing and testing the FetchHero website.
It starts with the complete React frontend from `NazifALI/fetchhero`, keeping
the same `frontend/` layout. It does **not** publish to fetchhero.ai.

## Making a change with Claude

1. Give Claude access to this repository. For local editing with Claude Code,
   clone this repo and open its folder. With Claude Desktop, use a setup that
   can edit files and push to GitHub; a read-only connector cannot publish.
2. Ask Claude to read `CLAUDE.md`, then describe the change in ordinary language.
   For example: "Make the headline clearer and the main button more prominent.
   Keep the FetchHero branding and check the mobile layout."
3. Ask Claude to check the change and commit and push it to `main` in **this repo**.
4. Open **Actions -> Website preview** on GitHub. Wait for the green check, then
   refresh the preview link. If it fails, give Claude the failed step's error.

There is no need to run a backend or configure Azure. Forms use the existing
**dev backend**, so submissions are real dev records, not simulations. Use only
made-up test information. Never enter customer data, real passwords used
elsewhere, API keys, or payment details.

The current public navigation does not expose sign-in. Existing account routes
are retained for source compatibility; social sign-in still uses the backend's
original callback domain and is not configured to return to this preview.
Preview builds disable production Google Analytics, request no search indexing,
and keep the download button on early access (no unverified DMG is published).
The repository and preview are public; noindex is not access control.

## Handoff for the live website

Send the owner the preview link, the commit link, and a short description of
what changed. The owner reviews and copies approved frontend changes into the
main FetchHero repository before deploying fetchhero.ai. Nothing syncs or goes
live automatically.

See [the handoff guide](docs/handoff.md) for copy-back boundaries and
[local development](docs/development.md) for commands.
