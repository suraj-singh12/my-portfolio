# P2C local handoff · 24 December 2026

The P2C candidate is prepared locally on `feature/portfolio-v2` in the existing public `suraj-singh12/my-portfolio` repository, based on legacy main commit `a0ff087f7d88080882ed99d9fbf87d4579982de8`. The remote branch was created from that commit. The owner has authorized branch preparation. The legacy `main` and Firebase-hosted site remain unchanged. P2C content and imagery are provisional. The owner has approved uploading this draft candidate to the public feature branch. Final content and imagery approval, production publication, deployment and DNS changes remain pending.

**The 95 mobile performance target remains open.** Paired medians moved from 90 to 88 on Home, 93 to 73 on SentriFace Edge, 80 to 85 on Android Rescue and 86 to 97 on GNSS Android & Command. Each page saved one request and 73,788–88,204 transferred bytes. Median LCP improved on all four. Every final run stayed below 2.5 s with zero layout shift. Timing varied too much to establish a speedup or rule out a regression on Home or Edge. Verify on a stable Mac before relying on these scores.

## Implementation

Each route imports its own narrative into Study. Keep the entry filename and typed slug aligned. Astro inlines the small styles. Newsreader uses the original heading optical size throughout. The compact Rescue screenshot has responsive sources and a keyboard-accessible full-size link. The introduction, evidence, limitations, routes, metadata, local assets and script-free interactions remain intact. No dependency changes.

## Production checks

Both root and the original `/portfolio/` test path passed `npm run validate` with zero diagnostics, five documents and 125 internal references each. Astro preview returned 200 for all four routes and the custom 404 body with status 404 for an unknown path on both bases. Titles, canonical links, metadata, JSON-LD, robots, sitemap and social assets matched P2B at root. GitHub remains the sole contact. No private Edge source was accessed or linked. External availability was not retested.

Linux Chromium 156 and Playwright WebKit 26.5 passed both bases at ten widths from 320 to 1920 px. Checks covered image decoding, overflow, local requests, console errors, skip navigation, focus, mountain hover and reduced motion, status links, next and return paths, 404 recovery and touch with scripts disabled, including opening original images. No physical device, Safari, Brave, Mac or deployed site was tested.

Reviewed all four pages before and after at 320, 390, 768, 1024, 1440 and 1920 px. The mountain, diagrams and reading order held. Minor type rasterization changed. Only Rescue changed full-page height, by 23–68 px. The four unchanged share cards retain readable titles at reduced size. Fine UI details still need the page or full-size view. The visual archive includes 48 full pages, nine paired comparisons (P2B left) and the four share cards.

## Paired mobile measurements

Lighthouse 13.9.1 and Chromium 156.0.8078.79 ran under Node 24.22.3 on a Linux x86-64 cloud VM (AMD EPYC 7763, four CPU equivalents by quota, 16 GiB). Each cold headless run used a fresh profile, GPU disabled and a loopback static server. Mobile simulation used 412 × 823 at 1.75×, 150 ms RTT, 1,638.4 Kbps and 4× CPU slowdown. Three fixed rounds rotated the first route and alternated which build ran first in each adjacent pair. No concurrent builds or captures. All samples retained.

| Page | Performance P2B → P2C | Final LCP, s | Final TBT, ms | Fewer bytes |
|---|---:|---:|---:|---:|
| Home | 90 → 88 | 1.88 | 448 | 73,788 |
| Edge | 93 → 73 | 1.80 | 1,624 | 78,711 |
| Rescue | 80 → 85 | 1.37 | 602 | 88,204 |
| GNSS | 86 → 97 | 1.11 | 202 | 76,167 |

All 24 audits scored 100 for accessibility, best practices and SEO. The full 24 reports, trace summaries, CSV and runner accompany the P2C report. For an independent check use [the Mac procedure](PERFORMANCE.md). Do not pool older handoff scores with these runs.

## Owner approval for P3

- [ ] Confirm “Suraj Singh”, “Product Builder & Systems Engineer”, the full “I design, build and ship software…” introduction, GitHub profile, contact invitation, author metadata and footer.
- [ ] Approve “I like the part of building a product where a test changes my mind”, both About paragraphs including Codex and Kiro, and all three “My approach” decisions.
- [ ] Check every “My contribution” and outcome. For Edge, confirm local review, wording, architecture, setup, licensing and qualification responsibilities. Keep it in development. Recheck the public standby page, which returned HTTP 503 in P2B.
- [ ] Confirm Rescue workflow, AI review, disconnect testing and packaging. Local 3.1.0 is released. Keep simulator testing separate from physical reconnect and clean-install checks, which remain open. Verify GNSS delivery rules, interface review and acceptance planning. Version 2.0.0 is a software-qualified pre-release with field acceptance pending.
- [ ] Clear the SS mark, mountain, anonymous face concept, fictional route, diagrams and four social cards. Confirm web and social rights for both Rescue hero crops, `selection.png` and `receipt.png`, including synthetic data labels. Confirm GNSS `fresh.png` and `stale.png` crops, attribution and GPL notice. See [content and provenance](CONTENT.md) for provenance.

Review [deployment controls](DEPLOYMENT.md) only for a separately authorized release.
