# P4 release qualification

Historical review of `4870cfb`. See [current checks and outstanding gates](STATE.md) for the integrated site.

**Decision · Pending.** The reviewed site is `4870cfbd5116cf327ed724349a7b89ffe0aa5f9b` on `feature/portfolio-v2`. The local checks found no reproducible defect that warranted a change to the site. This report does not authorize publication.

The owner requested a branch preserving the previous portfolio. At creation, [release/legacy-main](https://github.com/suraj-singh12/my-portfolio/tree/release/legacy-main) and remote `main` both pointed to `a0ff087f7d88080882ed99d9fbf87d4579982de8`. This records Git history. The identity of the build served by Firebase was not checked. No merge, deployment, DNS, hosting or Pages change occurred.

## Qualification matrix

Pass means the named check succeeded within its stated scope. Fail means a tested requirement was missed. Pending means evidence or authorization is missing. There were no confirmed failures in the completed checks.

| Check | Result | Evidence or remaining work |
| --- | --- | --- |
| Source and builds | Pass | Local and remote tips matched before testing. Node 24.22.3 validated both root and `/my-portfolio/`. Each build had 0 diagnostics, 5 documents and 125 internal references. No executable site JavaScript or external stylesheets. |
| Responsive layout | Pass | Linux Chromium 156.0.8078.79 checked five documents at 22 widths on each base, 320–1920 CSS px. No horizontal overflow. Reviewed the desktop and mobile captures. Android Rescue selected the correct image at 660 and 661 px, including repeated resizing. |
| Accessibility and keyboard | Pass | Axe-core 4.14.1 reported zero violations in 20 scans at 390 and 1440 px across both bases. Tab order and visible outlines passed for 308 link stops at 412 and 1440 px. Skip link, hero profile, mountain focus and Enter activation worked. This is scoped testing, not a WCAG certification. |
| Motion and interaction | Pass | The 0.85 s hover animation ran with normal preferences. Reduced motion disabled the trail animation and smooth scrolling. Gallery, engineering decisions, status links and the next-study cycle worked. |
| Touch and JavaScript off | Pass | Chromium emulation at 320 and 375 px on both bases. Tapped the three 44 px markers and their labels, section links, original images, return links and 404 recovery. No physical device was used. |
| Metadata and sharing | Pass | Unique route canonicals, matching Open Graph and Twitter titles, descriptions and image references, Person and CreativeWork data, four 1200 × 630 JPEGs inspected. Each sitemap contains the four content pages. Robots points to that build’s sitemap. |
| Custom 404 | Pass | Astro preview returned HTTP 404 for shallow and nested missing paths on both bases. The page had noindex, no canonical and a working link to the correct base. All four primary pages returned 200. |
| Content boundaries and notices | Pass | The three maturity labels agree with the recorded evidence in [Content](CONTENT.md). Only the public Edge destination appears in the case study. Personal exclusions are intact. All three font notices and the GNSS license were present in both builds. |
| External reachability and current releases | Pending | Nine unique visitor URLs match the recorded sources. The Cloud network and repository restrictions prevented fresh public destination checks. A blocked check is not evidence that a destination failed. |
| Native Safari and Brave | Pending | The owner’s Mac was unavailable. Chromium viewport and touch emulation provide no native Safari or Brave results. |
| Mobile Lighthouse | Pending | No stable Mac session, so 0 of 12 measurements available. No Cloud benchmark or optimization pass. |
| Publication rights and authorization | Pending | See the checklist below. The workflow is manual and its build is restricted to main. Repository settings and live permissions were not inspected or changed. |

## Performance evidence

Each viewport used a fresh Chromium context per page on local Astro preview. Values sum navigation and resource timing encoded body sizes after initial network idle, before scrolling. They exclude headers. Resource counts are browser timing entries and can include repeated icon entries. These are payload observations only.

| Page | 412 × 823 at 1.75×, bytes | 1440 × 960 at 1×, bytes | Mobile Lighthouse samples |
| --- | ---: | ---: | ---: |
| Home | 277,251 | 395,357 | 0/3 |
| SentriFace Edge | 191,761 | 191,761 | 0/3 |
| Android Rescue | 183,560 | 206,544 | 0/3 |
| GNSS Android & Command | 157,080 | 157,080 | 0/3 |

No current score, LCP or CLS median can be reported. Keep historical P2C numbers separate. There is no measured bottleneck on this revision that justifies optimization. Use the [Mac procedure](PERFORMANCE.md) for the pending test. Require all four category medians ≥95, median LCP <2,500 ms and median CLS <0.1 on each route. Retain every run. Investigate traces before considering at most one targeted change and one verification cycle.

## Remaining checks and approvals

- [ ] On the Mac, record macOS and native Safari and Brave versions. In each browser, verify narrow and wide layouts, mountain links, keyboard focus, reduced motion, image enlargement, navigation with scripts disabled and a missing route. Record browser-specific settings, including Safari keyboard navigation and Brave Shields.
- [ ] Complete the 12 sequential Mac Lighthouse runs and review warnings, trace evidence and medians.
- [ ] Recheck [LinkedIn](https://www.linkedin.com/in/suraj-singh-5092/), [GitHub](https://github.com/suraj-singh12) and the [public Edge page](https://sentriface.in/). The earlier standby response was 503. Current availability is unknown. Keep Edge in development unless public evidence changes.
- [ ] Compare [Android Rescue](https://github.com/suraj-singh12/android-rescue-bridge), [Local v3.1.0](https://github.com/suraj-singh12/android-rescue-bridge/releases/tag/v3.1.0) and its [test record](https://github.com/suraj-singh12/android-rescue-bridge/blob/main/android-rescue-local/docs/ACCEPTANCE_69.md). The three-file retry example is simulated. Physical reconnect and clean installation remain unconfirmed.
- [ ] Compare [GNSS](https://github.com/suraj-singh12/gnss-android-tracking), [v2.0.0](https://github.com/suraj-singh12/gnss-android-tracking/releases/tag/v2.0.0) and [architecture notes](https://github.com/suraj-singh12/gnss-android-tracking/blob/main/docs/architecture.md). Preserve the software-qualified pre-release label and pending physical acceptance unless newer evidence supports an update.
- [ ] Confirm publication rights for the mark, mountain, face concept, fictional terrain, diagrams, screenshots, crops and share images. Verify [attribution and license obligations](CONTENT.md), especially the Android images and GNSS extracts. Included notices alone cannot establish permission.
- [ ] Owner to confirm the publication destination and final public claims against the rechecked releases. The approved employment dates, GitHub and LinkedIn remain unchanged. Email, CV and portrait stay excluded. No new personal information is needed.

The root canonical is the proposed custom origin. The subpath build is a separate hosting simulation. Use the intended public URL at build time and verify it after any separately authorized release. A project-path robots file does not control robots policy at the origin root.
