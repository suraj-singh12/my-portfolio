# Suraj Singh · Portfolio

[Owner guides](user-docs/README.md) · [Handoff](docs/HANDOFF.md) · [Tracker](docs/STATE.md) · [SOP](docs/OPERATIONS.md)

A static Astro portfolio for Suraj Singh. The mountain links to three case studies. The rest of the homepage covers engineering decisions, independent projects, previous experience and contact. Use the sun or moon in the header to change appearance. With scripts disabled the site follows the system theme and every link still works.

**Status** · The approved content and résumé link are on `main`. Publication is pending. See [state and roadmap](docs/STATE.md) for current checks and [the operating guide](docs/OPERATIONS.md) for review and release steps.

## Run locally

Use Node 24 and npm. To review the latest source in a clean checkout, run these commands from the repository root.

```sh
git switch main
git pull --ff-only origin main
git rev-parse HEAD
npm ci
npm run validate
npm run preview
```

Open the address printed by Astro. Compare the revision with the handoff before running [Mac qualification](docs/PERFORMANCE.md). Stop the preview with Control-C.

For edits on an up-to-date `dev` branch, use the development server.

```sh
npm ci
npm run dev
```

The development server normally uses http://localhost:4321/.

- `npm run check` runs strict Astro and TypeScript diagnostics.
- `npm run build` writes static files to `dist/`.
- `npm run validate` runs both, then checks links, asset paths, fragments, canonical URLs, JSON-LD, sitemap entries and the 404 output.
- `SITE_URL=https://suraj-singh12.github.io/my-portfolio/ npm run validate` tests subdirectory hosting. Use the same environment variable for preview and open `/my-portfolio/`.

The default canonical target is the **proposed** custom domain. No domain or publication is required to run locally. The manual Pages workflow takes the actual address from GitHub.

## Edit the portfolio

Use [site.ts](src/content/site.ts) for the introduction, profile links, contact text and experience. Replace the [résumé viewer link](docs/CONTENT.md#résumé-and-link-behavior) in `person.resume`. Use [projects.ts](src/content/projects.ts) for the gallery, project status and case summaries. See [the content guide](docs/CONTENT.md) before changing sources, screenshots or personal details.

## Firebase Hosting after approval

After separate release approval, the owner can publish from the repository root on macOS with Node 24 and an authenticated Firebase CLI. The last command replaces the live site at <https://portfolio-suraj-singh.web.app/>.

```sh
git switch main
git pull --ff-only
npm ci
firebase deploy --only hosting
```

The Hosting hook runs `npm run validate:firebase` and uploads the resulting `dist/` only after validation succeeds. To build without publishing, run `npm run validate:firebase` alone. No `firebase init` or global installation is required. See [delivery instructions](docs/DEPLOYMENT.md) for login and the CLI alternative.

## Routes

| URL relative to the deployment | Purpose |
| --- | --- |
| `/` | Work, engineering decisions, experience and contact |
| `/work/sentriface-edge/` | Local computer vision and human review |
| `/work/android-rescue/` | Authorized file recovery and transfer |
| `/work/gnss-command/` | Offline team positioning |
| `/404.html` | Return to the home page |

## Maintainer guide

Read [current state](docs/STATE.md), [architecture](docs/ARCHITECTURE.md), [design](docs/DESIGN_SYSTEM.md), [content and licensing](docs/CONTENT.md), [performance checks](docs/PERFORMANCE.md) and [deployment and rollback](docs/DEPLOYMENT.md). Contributors using agents should also read [AGENTS.md](AGENTS.md).

The previous React source is preserved at `release/legacy-main` in [my-portfolio](https://github.com/suraj-singh12/my-portfolio). Pushing a commit does not run the manual Pages workflow or the Firebase CLI. Review the outstanding qualification items before publishing.
