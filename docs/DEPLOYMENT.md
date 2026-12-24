# Delivery and rollback

The [P4 review](QUALIFICATION.md) leaves publication pending. The owner requested `release/legacy-main` as a snapshot of remote `main` at `a0ff087`. It preserves the earlier source without verifying the deployed build. The following operations are for a future owner-approved release.

## Development

The owner authorized use of the existing public repository `suraj-singh12/my-portfolio` on `feature/portfolio-v2`, branched from the legacy `main` at `a0ff087f7d88080882ed99d9fbf87d4579982de8`. The legacy Create React App source and Firebase configuration remain on `main`. The feature branch replaces the working tree with the Astro candidate and contains no Firebase deployment configuration. Do not merge, publish, enable Pages, change DNS or deploy to Firebase. The owner has approved this draft upload to the public feature branch. Final content and imagery approval is still required before production publication. Establish `dev` as an integration branch only after the owner confirms the migration and hosting plan. No workflow runs on push.

```sh
git switch feature/portfolio-v2
npm ci
npm run validate
SITE_URL=https://suraj-singh12.github.io/my-portfolio/ npm run validate
SITE_URL=https://suraj-singh12.github.io/my-portfolio/ npm run preview
```

For the last command, open http://localhost:4321/my-portfolio/. Use the printed port if different. For the domain-root build, omit SITE_URL for both commands. Never include credentials, a query string or a fragment in SITE_URL.

## Manual GitHub Pages release

1. Once the migration, public source and hosting plan are authorized, establish reviewed integration and release branches. Keep the legacy commit available for rollback. The existing `main` is the default branch. Only after approval should it include `.github/workflows/pages.yml` on it.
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

## Rollback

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
