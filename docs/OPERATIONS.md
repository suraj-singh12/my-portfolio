# Operating procedures

## Start a change

1. Read [AGENTS.md](../AGENTS.md). Confirm this is the dedicated portfolio checkout with `git remote -v`, `git status -sb` and `git branch -vv`. Check the remote tips with `git ls-remote --heads origin`. Preserve any local work. Never include credentials in remote URLs.
2. Fetch the current branches. Start from a clean `dev` and use `git pull --ff-only origin dev`. Investigate any divergence before editing.
3. Update [typed content and evidence](CONTENT.md) first. Review release tags and their qualification notes, then check each claim against those records. When offline, preserve the last verified wording and flag checks as pending. Check permission to reuse all visual material in the site and social images. Never add real personal tracks, files or face data.

## Review a change

- Run the [README commands](../README.md) for root, Pages and Firebase. The last build replaces `dist/`. Preview using the same base as the build. Check the homepage, all three case studies and an unknown nested path.
- Inspect both color schemes at 320, 390, 768, 1024 and 1440 px and around each changed breakpoint. Check wrapping, image crops, contrast and legibility. Check with browser zoom, reduced motion, blocked storage and scripts off.
- Tab through the skip link, navigation, appearance button, gallery, next study and footer. Activate with the keyboard. Test touch targets, theme changes across pages, all three mountain labels, image links and 404 recovery. Run an accessibility scan and inspect screenshots.
- Check that external links and full-size images open in a new tab without an opener or referrer. Keep internal navigation in the current tab. Verify the [résumé](CONTENT.md#résumé-and-link-behavior) in a signed-out browser. Record live availability separately from link behavior.
- Confirm social metadata, canonical origin, sitemap, robots, contact links, license files and external destinations. Check `git diff --check`, staged changes, untracked files and generated output for accidental private data or credentials. Keep temporary output outside the repository. Record browser versions and distinguish emulation from native checks.
- For editorial changes, compare affected HTML with the last reviewed build. Refresh 1200 × 630 social images when their visible copy changes. Check that the new wording also reaches the description, share tags and structured profile. Reuse previous evidence only for unchanged behavior.
- Record each release claim separately from URL availability. Distinguish owner-supplied review results, direct observations and prior documentation. Preserve outstanding physical-device tests when a release tag is confirmed.
- Update the state and evidence. Share the exact Git revision, a private preview, representative screenshots and open decisions for owner review. Wait for approval before a push or merge. Complete the [Mac checks](PERFORMANCE.md) against the intended revision before calling it qualified.

## After every merge into main

1. Compare `git rev-parse main` with `git ls-remote origin refs/heads/main` and inspect the changed files. Verify the remote tips again after any documentation commit. Re-read every affected project document and user guide, including README, setup, editing instructions, operating procedures, diagrams, state, qualification and rollback guidance. Correct them to match the merged behavior. Record the revision reviewed and any remaining gaps.
2. Verify the documented commands on that revision. Keep credentials and machine-specific paths out of examples. Reconcile dev with the approved main history when authorized. Avoid duplicate workflow runs.
3. A merge and a public release are separate decisions. Follow [delivery and rollback](DEPLOYMENT.md) only with specific approval for the intended target. Record the previous live release, the new SHA, actual origin and post-release checks. If a rollback is needed, verify the target with the owner first.

## Live Project Tracker Standard

**Before work**, read the mandatory records and [live tracker](STATE.md), then [handoff](HANDOFF.md), this procedure, [system map](../user-docs/SYSTEM_MAP.md) and the [owner guides](../user-docs/README.md). Reconcile them with live refs, PRs, issues, the implementation and relevant evidence. Identify design intent, constraints, owners and approvals. Reopen a settled decision only with a recorded reason.

**At each meaningful milestone**, update the owning record. Date the outcome, link evidence and record the decision, rationale, remaining risk and next action. Preserve prior entries. Keep credentials and private data out of Git. Separate proposals from owner approvals, and planned, in progress, blocked and completed work. Track implementation, merge, release, deployment or installation and independent verification separately. Distinguish production from development and software checks from hardware or field acceptance.

**Before handoff**, record results, skipped checks, limitations, dependencies, responsible person and the exact next action with its acceptance criterion. The next agent must be able to resume from this repository alone. **A task is not complete until its relevant project records are current.**

After every merge to `main`, compare the landed revision to its previous tip. Review affected engineering docs, owner guides, diagrams, commands and tracker entries. Correct discrepancies through the usual review path. Confirm a clean review without creating a bookkeeping commit.
