# Delivery and rollback

The editorial update is on `main`. Check [current qualification and approvals](STATE.md) before any release. Publication requires separate permission for the revision and destination.

The [P4 review](QUALIFICATION.md) leaves publication pending. The owner requested `release/legacy-main` as a snapshot of remote `main` at `a0ff087`. It preserves the earlier source without verifying the deployed build. The following operations are for a future owner-approved release.

## Firebase Hosting from main

The owner promoted the Astro site to `main`. The legacy Firebase project alias in `.firebaserc` and the Hosting site in `firebase.json` both point to `portfolio-suraj-singh`. The old React build directory was `build/`. The CLI is configured to publish Astro’s `dist/` with real page directories and a custom `404.html`. Keep the static routing and avoid a catch-all rewrite. No sign-in details or generated Hosting caches belong in Git.

From a clean checkout on macOS with Node 24, run `git switch main`, `git pull --ff-only` and `npm ci`. The following local check builds for the existing Firebase address without publishing.

```sh
npm run validate:firebase
npm run preview
```

Stop the preview before publishing. With the Firebase CLI installed, use `firebase login` if needed. The owner can then run `firebase deploy --only hosting`. Without a global CLI, use the following equivalent commands. Skip login if already signed in to the right account.

```sh
npx --yes firebase-tools@16.0.1 login
npx --yes firebase-tools@16.0.1 deploy --only hosting
```

The deploy command replaces the current site at <https://portfolio-suraj-singh.web.app/>. It runs the Hosting predeploy hook, which sets the Firebase canonical origin for this build and runs the full validation. This rebuild prevents accidentally uploading an earlier Pages subpath build. The command publishes the local checkout, so verify the branch and working tree first. Check all four routes, social images, sitemap, robots and a missing URL after publication.

## Optional GitHub Pages build

The alternate Pages build still takes its URL from `SITE_URL`.

```sh
SITE_URL=https://suraj-singh12.github.io/my-portfolio/ npm run validate
SITE_URL=https://suraj-singh12.github.io/my-portfolio/ npm run preview
```

Open the printed preview URL under `/my-portfolio/`. Never include credentials, a query string or a fragment in `SITE_URL`.

## Manual GitHub Pages release

1. Only use this alternate release path with separate approval. The workflow on `main` requires manual dispatch.
2. In Settings → Pages select GitHub Actions. Restrict the `github-pages` environment to `main` and require owner review where the plan supports it. Restrict workflow dispatch to trusted maintainers. Manual dispatch alone does not identify the owner.
3. Record the currently published commit and the accepted main SHA. On owner approval, choose Actions → Publish portfolio → Run workflow → main, or run the command below in the connected repository.
4. Verify the workflow's reported URL, the three deep links, static assets, 404, canonical URLs, contact links and sitemap. Record the run and revision in the release notes.

```sh
gh workflow run pages.yml --ref main
gh run list --workflow pages.yml --limit 1
```

The build job reads the Pages URL, runs a locked install and validates before uploading `dist`. The deployment job alone has Pages write and OIDC permissions. No custom-domain file is forced. A project-path robots file is published under that path, but crawlers consult the origin root for robots rules.

## Later custom domain

First verify domain ownership in GitHub. With explicit approval, configure the Pages custom domain `suraj.sentriface.in`, then create the dedicated DNS CNAME for `suraj` pointing to `suraj-singh12.github.io` without a path. Preserve unrelated DNS records. Keep any proxy disabled during DNS and certificate validation. Wait for GitHub’s DNS check and certificate, enable Enforce HTTPS, and dispatch again so the generated metadata uses the new origin.

```sh
dig +short CNAME suraj.sentriface.in
curl -I http://suraj.sentriface.in/
curl -fI https://suraj.sentriface.in/
curl -fsS https://suraj.sentriface.in/sitemap.xml
```

Check the HTTP redirect and certificate hostname, deep links, asset requests, and that the sitemap and canonical URLs no longer contain the repository prefix. Never disable TLS verification to make a check pass.

## Firebase rollback

For a previously published Firebase version, use the intended site’s release history in Firebase Hosting to identify and roll back to the prior release. The Git snapshot records source only. Confirm the actual deployed version before choosing a rollback target.

## Pages rollback

For a bad release, restore the last known-good tree on a new branch from current main. This restores repository files, including workflow and docs. Start clean and inspect the diff. Replace the example SHA variable with the recorded approved revision.

```sh
git switch main
git pull --ff-only
git switch -c fix/restore-portfolio
git restore --source="${GOOD_SHA:?Set GOOD_SHA first}" --staged --worktree -- .
git diff --cached --stat
npm ci
npm run validate
git commit -m "Restore last verified portfolio release"
```

Review the rollback PR into main, dispatch the same workflow after acceptance, verify the public URL, and synchronize dev. Keep history intact. A DNS change needs its own separately authorized rollback.

## Official references

[Custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · [Pages configuration](https://github.com/actions/configure-pages) · [Upload](https://github.com/actions/upload-pages-artifact) · [Deploy](https://github.com/actions/deploy-pages) · [Custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
