# Architecture

Astro 7 generates independent HTML documents. TypeScript is strict. CSS handles layout, motion and focus. The gallery has a single editorial layout. A small inline script controls appearance only. JSON-LD supplies structured metadata. There is no runtime service, tracking, remote font request or database.

| Location | Responsibility |
| --- | --- |
| `astro.config.mjs` | Derive the origin and base path from one absolute SITE_URL |
| `src/content/site.ts` | Person, about, employer, dates, profile and résumé links, new-tab attributes, URL helpers and numbering |
| `src/content/projects.ts` | Ordered project records, images, release status, decisions, introduction, project role, outcome, preview descriptions and public links |
| `src/layouts/Page.astro` | HTML shell, fonts, navigation, footer, sharing data and JSON-LD |
| `src/pages/index.astro` | Home, introduction and approved experience with semantic dates |
| `src/components/` | Range links, Work gallery, Artwork treatments, Approach diagrams and Icon paths |
| `src/pages/work/*.astro` | A static entry per slug, importing only the relevant narrative and its scoped styles |
| `src/layouts/Study.astro` | Shared case-study shell, Project role, status links and next study, with a narrative slot |
| `src/components/studies/` | Opening and the three narratives. The typed art key selects the opening treatment. |
| `src/styles/studies.css` | Case-study typography, reading width, evidence section and navigation |
| `src/pages/` | Also contains 404, sitemap and robots endpoints |
| `src/assets/`, `public/` | Build-processed images, static mark, social images, fonts and notices |
| `src/appearance.js`, `src/components/Appearance.astro`, `src/styles/night.css` | Appearance override, keyboard-operable toggle and night palette |
| `src/styles/global.css` | Tokens, shared type, interactions and responsive shell |
| `scripts/check-dist.mjs` | Check emitted references, approved destinations, appearance script, profile data and social tags |

Use `local('path/')` without a leading slash and `study(slug)`. The helper normalizes the trailing slash in BASE_URL, so preview accepts both URL forms. Keep the origin separate when building absolute metadata. The sitemap, gallery, navigation and route entries use the same typed records. Each entry calls `projectFor` with its slug. Check that the filename matches the slug. Astro includes component CSS for everything imported by an entry, even if a branch would omit the markup. Keep narrative imports in those entries.

The small per-page stylesheets are inlined at build time to avoid a render-blocking fetch. Shared CSS is repeated across documents. Recheck compressed HTML and the trade-off against a cached sheet if styles grow. See [performance checks](PERFORMANCE.md).

The night stylesheet starts with a system media query. The head script applies a saved preference before paint, then binds the button. The only local storage value is a color preference. If storage is unavailable, the button still works for the current document. No preference leaves the browser. Raw inline content comes exclusively from reviewed source files. The validator compares the executable script in each document to its source.

## Project mind map

```mermaid
mindmap
  root((Portfolio))
    Source
      dev integration
        Visual acceptance
        Approved changes to main
      main stable
      release/legacy-main snapshot
      feature/portfolio-v2 history
    Astro build
      Typed profile and projects
      Local fonts and responsive images
      Static pages
        Ridge and gallery
        Engineering decisions and About
        Three studies with evidence
        Custom 404
      Optional theme override
      Metadata, sitemap and robots
    External links
      LinkedIn and GitHub
      Google Drive résumé viewer
      Public product page
      Public release and test records
    Review
      Root, Pages subpath and Firebase validation
      Accessibility and visual review
      Mac qualification and rights
      Documentation after each merge
    Approved delivery
      Manual Firebase CLI
        Predeploy validation
        Hosting release history
      Alternative Pages dispatch
        Validate Pages URL
        Upload dist
        Restore known good tree if needed
      Future approved domain and HTTPS
```
