# Live project tracker · Portfolio

[Handoff](HANDOFF.md) · [Owner map](../user-docs/SYSTEM_MAP.md) · [Operating procedure](OPERATIONS.md)

**24 December 2026** · [Approved editorial work](https://github.com/suraj-singh12/my-portfolio/commit/c21f594b195df87cb56cf0078c9ecd75615ed684) preceded the résumé and link change documented below. [7aea133](https://github.com/suraj-singh12/my-portfolio/commit/7aea133f619c6ac872be27970d70198ce1d9b58d) was the matching main and dev record. Source integrated. Publication pending. No hosted state inferred.

**Settled** · Keep the accepted design and concise homepage. The studies carry evidence and limits so the overview remains easy to scan. Preserve the owner-approved September 2024 résumé viewer pending a replacement decision. [Design](DESIGN_SYSTEM.md) · [Content](CONTENT.md)

**Next in order**

1. Editor and owner · The GNSS study currently cites 2.0.0. [2.1.0](https://github.com/suraj-singh12/gnss-android-tracking/releases/tag/v2.1.0) is a newer software pre-release. Decide whether to retain the dated case study or update the public claims and previews. No public copy changed here.
2. Reviewer · Verify all external destinations signed out, document asset rights and run the native Mac and performance checklist on the exact candidate. Record results and unresolved gaps.
3. Owner · Publication remains blocked pending the above evidence, destination, previous live version and specific approval. Use [delivery](DEPLOYMENT.md). Retain the evidence below as dated history.

## Résumé and link behavior


Verified [`56ee232`](https://github.com/suraj-singh12/my-portfolio/commit/56ee2328cd3e6d2454e6ce3bca90f6064e2a0fc9) on both remote branches after promotion from `dev`. This follow-up updates the record only. The owner approved the September 2024 résumé. Its Drive viewer uses the same file ID as the legacy download. Sharing settings are unchanged.

**Publication pending.** No deployment, workflow dispatch, DNS or hosting change. [Legacy source](https://github.com/suraj-singh12/my-portfolio/tree/release/legacy-main) remains at `a0ff087f7d88080882ed99d9fbf87d4579982de8`. Confirm the live version in release history before any [rollback](DEPLOYMENT.md#firebase-rollback).

## Link checks

- Root, Pages subpath and Firebase URL validation passed with five documents and 125 internal references each. The validator also rejected eight broken link variants.
- Linux Chromium checked the hero at 29 widths from 320 to 1920 px in both themes. LinkedIn and View résumé stayed together. Ten axe scans across the five pages reported no violations.
- Keyboard on desktop and emulated touch with JavaScript off on mobile each opened 23 separate tabs. All had a null opener and empty referrer. Full-size images loaded. Internal navigation, status links and 404 recovery stayed in the original tab.
- External responses were simulated for browser checks. Cloud network restrictions prevented confirmation of live availability, including anonymous Drive access. Existing destinations, metadata, artwork and copy were preserved.

## Before publication

1. Recheck the ten destinations and product releases. Open the [résumé](CONTENT.md#résumé-and-link-behavior) signed out and confirm it displays the intended September 2024 file. Confirm that the SentriFace page is serving the intended content.
2. Obtain [image and social reuse approval](CONTENT.md#publication-decisions). Keep the portrait and direct email link excluded.
3. Run [native Safari, Brave and mobile Lighthouse on Mac](PERFORMANCE.md) against the final revision. Retain all 12 samples. No Mac was available here.
4. Obtain separate authorization for a specific release and target. Record the actual release under [operating procedures](OPERATIONS.md).

---

# Historical review · c21f594

Reviewed source [`86ad443`](https://github.com/suraj-singh12/my-portfolio/commit/86ad443c134222340ea6b288747a38ed1f0a1699) advanced `main` from `0f13a24` through the approved `dev` work. The editorial comparison starts at `ee53f27`. The follow-up handoff changes documentation only. Match the full `main` hash in the handoff before running Mac checks.

## Editorial review

The four primary pages went from 1,675 to 1,206 words in the rendered HTML bodies, including navigation and captions. Each project has a short summary and a Project role line in its study. All four sharing images were refreshed. The reviewed styles, scripts, artwork, links, dates and retry table matched the previous candidate.

| Check | Result | Evidence |
| --- | --- | --- |
| Builds | Pass | Node 24.22.3. Root, Pages subpath and Firebase URL builds each produced five documents, 125 internal references and zero diagnostics. A clean install and preview of the landed source reproduced the reviewed root build byte for byte. |
| Layout | Pass | Linux Chromium 156.0.8078.79. Five pages at 18 widths from 320 to 1920 px, both themes and bases. No overflow. Root also passed at 200% zoom in a 1280 px window. Reviewed phone and desktop screenshots. |
| Accessibility and navigation | Pass within scope | 40 axe scans at 390 and 1440 px found no violations. Checked 328 keyboard stops, skip link, study navigation, reduced motion, appearance persistence and blocked storage. Touch was emulated. Mountain navigation and recovery from a missing URL worked with scripts off. |
| Sharing and privacy | Pass within scope | Root and subpath canonicals, structured data, robots, sitemap, four 1200 × 630 previews, 404 status, approved links, notices and personal exclusions checked. No external resources requested. |
| Product evidence | Reviewed | Owner brief and recorded release evidence support the [project descriptions](CONTENT.md). Edge is in development. Android Rescue Local 3.1.0 is released. GNSS 2.0.0 is a software-qualified pre-release. Physical acceptance remains open. |

---

# Historical review · ee53f27

The starting point was the clean local `dev` commit `12d2eec79d51bd350e4e6e394b5f2cd5e0a3f918`. The acceptance candidate is the commit containing this update. Match `git rev-parse HEAD` against the delivered full revision before testing. Remote main remained at `0f13a24`. No push, merge, deployment, DNS or hosting change was made.

## Editorial scope

The introduction uses the owner’s wording. About connects interface and architecture decisions to a concrete example of implementation review, simulator testing and release. The Edge study now explains offline review, keeping data local, licensing, the public site, enquiries and release preparation. The two changed social images were recaptured with the original composition. No dependency, layout, artwork source, appearance or navigation change was needed.

## Final checks

| Check | Result | Evidence |
| --- | --- | --- |
| Production builds | Pass | Node 24.22.3. Default root, Pages subpath and Firebase URL builds each produced five documents with 125 checked internal references and zero diagnostics. No upload. |
| Changed pages | Pass | Chromium 156 on Linux, Home and Edge at 14 widths from 320 to 1920 CSS pixels in light and dark on both root and Pages. Reviewed phone and desktop captures. No overflow. |
| Interaction and accessibility | Pass within scope | 16 axe scans at 390 and 1440 px on the two changed pages across both themes and bases found zero violations. Skip link, hero and mountain keyboard focus, reduced motion, appearance switch, touch emulation, scripts off, study navigation and 404 recovery passed. |
| Preserved work | Pass | Compared with the verified build of `12d2eec`. Android Rescue, GNSS and 404 bodies were identical. Header, footer, styles, images, SVGs, link targets and experience dates matched. The previous full navigation and storage tests remain relevant to unchanged code. |
| Sharing and privacy | Pass within scope | Canonicals, sitemap, robots, social tags, 1200 × 630 images, JSON-LD, notices and missing paths passed on root and Pages. Checked public output for unintended personal information and common credential patterns. |
| Releases | Confirmed from supplied review | Published Android Rescue Local v3.1.0 and software-qualified GNSS pre-release v2.0.0 agree with the recorded sources. Physical acceptance remains separate. See [content evidence](CONTENT.md). |
| Live destinations | Pending | Nine URLs match the approved list. The Cloud proxy blocked LinkedIn and SentriFace. GitHub web access was restricted. The checks establish URL consistency only. |
| Native and performance | Pending | No Mac connected. No native Safari or Brave results or Mac Lighthouse samples. Use [the procedure](PERFORMANCE.md) on this candidate and retain all 12 measurements. |

## Remaining decisions

1. Owner accepts the final copy and confirms [image publication rights](CONTENT.md#publication-decisions). No additional personal details are needed.
2. Before release, recheck live links and complete native and performance qualification. Keep the public Edge link under review given the earlier standby response.
3. Wait for explicit approval before a push, merge or release. Follow [operations](OPERATIONS.md) after a merge. Use [delivery and rollback](DEPLOYMENT.md) for any later authorized release.

## Previous visual review · 12d2eec

### Checks on the previous candidate

| Scope | Result | Evidence |
| --- | --- | --- |
| Production output | Pass | Node 24.22.3, root, GitHub Pages subdirectory and Firebase canonical builds. Zero diagnostics, five documents and 125 internal references in each. |
| Responsive layout | Pass | Linux Chromium 156.0.8078.79, both themes, both root and Pages previews, five documents, 30 widths from 320 to 1920 px. Fixed a narrow header target and a release label wrap. Reviewed desktop, tablet and phone captures. |
| Accessibility | Pass within scope | 40 axe scans across both themes, bases, five documents and two viewport sizes found zero violations. Skip link, reduced motion, gallery, next-study navigation and 328 keyboard focus stops passed. Touch and screen dimensions were emulated. |
| Appearance | Pass | System light and dark, keyboard toggle, cross-page persistence when storage is allowed, fallback with storage blocked and script-free navigation in both schemes. |
| Metadata and routes | Pass | Four canonical URLs per build, four social images at 1200 × 630, JSON-LD, sitemap, robots, license files and 404 recovery checked under root and Pages. Gzipped root HTML was 8,026–9,925 bytes per primary page. |
| Content and privacy | Pass within scope | Nine external destinations match the reviewed list. No off-site resource requests observed in page loads. Common credential patterns, personal exclusions and build paths checked. No new project images. |
| External evidence | Pending | Live reference and SentriFace requests were blocked. Only portfolio Git access was available. Earlier release evidence and the owner's brief support the descriptions. Recheck public links, release status and rights before publication. |
| Device and performance qualification | Pending | Native Safari and Brave on Mac, and three sequential mobile Lighthouse measurements per primary page. Apply the [Mac procedure](PERFORMANCE.md) to the exact candidate SHA. Preserve the [older P4 record](QUALIFICATION.md) separately. |

---

# Historical records

# Main · Manual Firebase Hosting

Portfolio v2 was promoted at `d9eb465`. The previous source remains on `release/legacy-main`. The [Firebase CLI setup](DEPLOYMENT.md) targets the existing site and validates an Astro build with the Firebase URL before upload. No deployment ran during setup.

Root, Pages subpath and Firebase builds passed validation with five documents and 125 internal references each. The Firebase CLI 16.0.1 predeploy hook and local static server were exercised without an upload. All four routes, sitemap, robots and homepage preview returned 200. A missing route returned the custom 404. Live account access and the deployed version were not tested.

# P4 · Qualification pending

See the [qualification matrix, performance evidence and owner checklist](QUALIFICATION.md) for the review of `4870cfb`. P4 changes documentation only. The P3.1 handoff below records the approved implementation.

# P3.1 · Editorial refinement

The starting commit was `76e521a`, the remote tip of `feature/portfolio-v2`. This handoff covers the feature branch only. No merge, publication, hosting or infrastructure changes were made.

## Before and after

| Area | P3 | P3.1 |
| --- | --- | --- |
| Introduction | “I build offline-first apps for desktop and Android. My work spans computer vision, file recovery and mapping for teams beyond Wi-Fi range.” | “I build desktop software, Android apps and computer vision tools with a focus on reliability, privacy and offline use.” |
| Professional context | Employer and dates appeared only in Experience | “Previously a Software Engineer at JPMorgan Chase.” The exact title and dates remain in Experience. |
| Contacts | View work and GitHub in the hero | View work and LinkedIn in the hero. GitHub remains in the footer and on public project pages. |
| Independent projects | General responsibilities followed by a three-file simulator result | Product ownership illustrated by photo review design, position sync, transfer retries, testing and managing a macOS release |
| Case studies | Internal labels such as “Sync sequence · One observation” and “Read the acceptance record” | “How one position reaches Command” and “Read the simulator test results” |

The homepage share image uses the revised introduction. The mountain, project illustrations and three case study previews are unchanged. Detailed simulator results stay in the Android Rescue case study.

## Owner checklist

- [x] Describe current work as independent projects. JPMorgan Chase appears only as past experience. Software Engineer I ran from January 2024 through April 2025. The software engineering internship ran from May through July 2023. Only roles and dates were approved.
- [x] Retain GitHub and the owner-confirmed LinkedIn profile. Leave email, portrait and CV out of this revision.
- [ ] If requested later, supply a current, public-safe PDF, a cleared portrait and an explicitly approved professional address. Check the PDF text, metadata and links before inclusion.
- [ ] Before publication, review the designation, first-person contributions, contact invitation and release labels. Check the public Edge landing page again given the earlier HTTP 503. Keep the review concept distinct from released software.
- [ ] Reconfirm web and social rights for the mark, mountain, diagrams, synthetic imagery, Android captures, GNSS extracts and share cards. Keep the attribution and license described in [Content](CONTENT.md).

Android Rescue Local 3.1.0 is released. Its three-file retry result comes from a simulator. Physical reconnection and clean installation remain open. GNSS Android & Command 2.0.0 is a software-qualified pre-release. Physical field acceptance is pending.

## P3.1 verification

- Both `npm run validate` and `SITE_URL=https://suraj-singh12.github.io/my-portfolio/ npm run validate` passed under Node 24.22.3. Each checked five documents and 125 internal references with zero diagnostics. Astro preview returned 200 for each content route and the custom 404 with status 404 for an unknown route on both bases.
- Chromium 156 on Linux checked all five documents at 15 widths from 320 to 1920 px under both bases. Reviewed desktop (1440 × 960) and mobile (390 × 844) screenshots. Verified skip link, keyboard focus including the hero LinkedIn link, reduced motion, mountain links, case navigation, 404 recovery and touch with JavaScript disabled. Axe-core 4.14.1 reported no violations in ten root-build scans. These checks use browser emulation.
- Checked the hero LinkedIn destination against the approved URL, the two footer links and profile data, canonical paths, sitemap, robots, Open Graph and Twitter tags. External destinations were checked by URL only. The portfolio has no new dependencies, client scripts, personal assets or private product links.
- An early resize run reported a decode error on Android Rescue. The final sweep passed. A separate check verified image decoding on both bases with fresh page loads and repeated switches across 660 and 661 px.
- The four content pages fetched the same resources as P3 at both capture widths, with zero initial layout shift observed. Gzipped HTML grew by 93 bytes on Home and shrank by 36–94 bytes on the three studies. No Lighthouse cycle was run.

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
