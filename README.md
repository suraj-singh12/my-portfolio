# Suraj Singh · Portfolio

P3.1 introduces Suraj Singh’s desktop, Android and computer vision work alongside his previous engineering experience. The mountain route and gallery lead to three case studies. Visitors can connect on LinkedIn or explore public code on GitHub. All reading and navigation work without scripts.

See the [P4 qualification matrix and remaining approvals](docs/QUALIFICATION.md) and [P3.1 content comparison](docs/STATE.md). The feature branch is for review. Deployment requires separate authorization.

## Run locally

Use Node 24 and npm. Run commands in the directory containing this file.

```sh
npm ci
npm run dev
```

Open the address printed by Astro, normally http://localhost:4321/. For a production preview, stop the dev server and run the following.

```sh
npm run validate
npm run preview
```

- `npm run check` runs strict Astro and TypeScript diagnostics.
- `npm run build` writes static files to `dist/`.
- `npm run validate` runs both, then checks links, asset paths, fragments, canonical URLs, JSON-LD, sitemap entries and the 404 output.
- `SITE_URL=https://suraj-singh12.github.io/my-portfolio/ npm run validate` tests subdirectory hosting. Use the same environment variable for preview and open `/my-portfolio/`.

The default canonical target is the **proposed** custom domain. No domain or publication is required to run locally. The manual Pages workflow takes the actual address from GitHub.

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

This candidate is prepared on `feature/portfolio-v2` in [my-portfolio](https://github.com/suraj-singh12/my-portfolio). The existing `main` branch and Firebase-hosted portfolio remain unchanged. Review the content, imagery and performance before deployment. The future integration branch and hosting destination are subject to owner review. Only run the publish workflow after owner authorization.
