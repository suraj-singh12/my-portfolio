# P3 · Professional positioning

Review branch `feature/portfolio-v2` continues P2C at `9193b8d`. The owner approved the branch update only. No deployment, merge, infrastructure or hosting change is part of P3.

## Before and after

| Area | P2C | P3 |
| --- | --- | --- |
| Introduction | “Product Builder & Systems Engineer” with a general description of failure scenarios | “Software Engineer & Product Builder” with desktop, Android, computer vision, recovery and offline mapping in the first two sentences |
| Experience | Personal philosophy and tool names | Independent projects, an Android Rescue release and simulator result, then two dated former roles |
| Work | Questions about privacy, cables and map markers | Concrete decisions about local photo review, retry receipts and the age of a position |
| Case studies | Some introductions led with questions and repeated caveats | Product benefit, contribution, implementation choices and a separate section on delivery and remaining tests |
| Contact and sharing | GitHub alone and the previous designation on four images | LinkedIn for conversations, GitHub for code, refreshed share cards and matching profile links |

The legacy `main` source at `a0ff087` and a local legacy build were reviewed separately. The Cloud network denied access to the live Firebase hostname, so the deployed version could not be compared directly. The older web-development introduction and six-project technology catalogue add little alongside the three current case studies. The legacy CV link dates to 2024. Its contents and currency were not verified. The existing outdoor portrait would need fresh approval before reuse.

## Owner checklist

- [x] Describe current work as independent projects. JPMorgan Chase appears only as past experience. Software Engineer I ran from January 2024 through April 2025. The software engineering internship ran from May through July 2023. Only roles and dates were approved.
- [x] Keep GitHub and add the owner-confirmed LinkedIn profile. Leave email, portrait and CV out of this revision.
- [ ] If requested later, supply a current, public-safe PDF, a cleared portrait and an explicitly approved professional address. Check the PDF text, metadata and links before inclusion.
- [ ] Before publication, review the designation, first-person contributions, contact invitation and release labels. Check the public Edge landing page again given the earlier HTTP 503. Keep the review concept distinct from released software.
- [ ] Reconfirm web and social rights for the mark, mountain, diagrams, synthetic imagery, Android captures, GNSS extracts and share cards. Keep the attribution and license described in [Content](CONTENT.md).

Android Rescue Local 3.1.0 is released. Its three-file retry result comes from a simulator. Physical reconnection and clean installation remain open. GNSS Android & Command 2.0.0 is a software-qualified pre-release. Physical field acceptance is pending.

## P3 verification

- Node 24.22.3, npm locked install. Both `npm run validate` and `SITE_URL=https://suraj-singh12.github.io/my-portfolio/ npm run validate` passed. Each had zero errors, warnings or hints, five documents and 125 internal references. No client scripts, external stylesheets or new dependencies.
- Astro preview returned 200 for the home page and three studies and the custom 404 with status 404 for a missing route under each base.
- Linux Chromium 156 with Playwright checked all five documents at 15 widths from 320 to 1920 px on both bases. No horizontal overflow or image decoding failures. Reviewed desktop (1440 × 960) and mobile (390 × 844) screenshots. Keyboard focus, skip link, reduced motion, mountain navigation, status and next links, experience and contact navigation, 404 recovery and script-free touch navigation passed. Axe-core 4.14.1 reported no violations in ten root-build scans across both sizes. These checks do not cover physical devices or other browser engines.
- Checked footer and Person links against approved URLs, canonical paths, sitemap, robots, JSON-LD, Open Graph and Twitter tags. Inspected all four 1200 × 630 previews. External destinations were checked by URL only. No private product sources, unapproved contact channels or legacy personal assets were added.
- Compared with a local build of `9193b8d` at both capture widths. The four content pages fetched the same subresources with the same body sizes. Observed initial CLS was zero. Gzip level 6 HTML grew by 175 bytes on Home, 65 on Edge, 83 on Rescue and 59 on GNSS. These are local payload and layout checks only. No new Lighthouse cycle was run.

**Performance qualification remains open.** Preserve [the paired Mac procedure and targets](PERFORMANCE.md). Medians must reach 95 in all categories with LCP below 2,500 ms and CLS below 0.1. See [deployment controls](DEPLOYMENT.md) for any separately authorized future release.

## Historical P2C measurements


Lighthouse 13.9.1 and Chromium 156.0.8078.79 ran under Node 24.22.3 on a Linux x86-64 cloud VM (AMD EPYC 7763, four CPU equivalents by quota, 16 GiB). Each cold headless run used a fresh profile, GPU disabled and a loopback static server. Mobile simulation used 412 × 823 at 1.75×, 150 ms RTT, 1,638.4 Kbps and 4× CPU slowdown. Three fixed rounds rotated the first route and alternated which build ran first in each adjacent pair. No concurrent builds or captures. All samples retained.

| Page | Performance P2B → P2C | Final LCP, s | Final TBT, ms | Fewer bytes |
|---|---:|---:|---:|---:|
| Home | 90 → 88 | 1.88 | 448 | 73,788 |
| Edge | 93 → 73 | 1.80 | 1,624 | 78,711 |
| Rescue | 80 → 85 | 1.37 | 602 | 88,204 |
| GNSS | 86 → 97 | 1.11 | 202 | 76,167 |

All 24 audits scored 100 for accessibility, best practices and SEO. The full 24 reports, trace summaries, CSV and runner accompany the P2C report. For an independent check use [the Mac procedure](PERFORMANCE.md). Do not pool older handoff scores with these runs.
