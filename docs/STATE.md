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
