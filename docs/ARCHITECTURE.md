# Architecture

Astro 7 generates independent HTML documents. TypeScript is strict. CSS handles layout, motion and focus. The gallery has a single editorial layout. There is no executable client script. The data-only JSON-LD block supplies structured metadata. There is no runtime service, tracking, remote font request or database.

| Location | Responsibility |
| --- | --- |
| `astro.config.mjs` | Derive the origin and base path from one absolute SITE_URL |
| `src/content/site.ts` | Person, contact links, URL helpers and numbering |
| `src/content/projects.ts` | Ordered project records, images, release status, decisions, introduction, contribution, outcome, preview descriptions and public links |
| `src/layouts/Page.astro` | HTML shell, fonts, navigation, footer, sharing data and JSON-LD |
| `src/pages/index.astro` | Home, introduction and approved experience with semantic dates |
| `src/components/` | Range links, Work gallery, Artwork treatments, Approach diagrams and Icon paths |
| `src/pages/work/*.astro` | A static entry per slug, importing only the relevant narrative and its scoped styles |
| `src/layouts/Study.astro` | Shared case-study shell, status links and next study, with a narrative slot |
| `src/components/studies/` | Opening and the three narratives. The typed art key selects the opening treatment. |
| `src/styles/studies.css` | Case-study typography, reading width, evidence section and navigation |
| `src/pages/` | Also contains 404, sitemap and robots endpoints |
| `src/assets/`, `public/` | Build-processed images, static mark, social images, fonts and notices |
| `src/styles/global.css` | Tokens, shared type, interactions and responsive shell |
| `scripts/check-dist.mjs` | Check emitted references, approved contacts, profile data and social tags |

Use `local('path/')` without a leading slash and `study(slug)`. The helper normalizes the trailing slash in BASE_URL, so preview accepts both URL forms. Keep the origin separate when building absolute metadata. The sitemap, gallery, navigation and route entries use the same typed records. Each entry calls `projectFor` with its slug. Check that the filename matches the slug. Astro includes component CSS for everything imported by an entry, even if a branch would omit the markup. Keep narrative imports in those entries.

The small per-page stylesheets are inlined at build time to avoid a render-blocking fetch. Shared CSS is repeated across documents. Recheck compressed HTML and the trade-off against a cached sheet if styles grow. See [performance checks](PERFORMANCE.md).

```mermaid
mindmap
  root((Portfolio))
    Typed content
      Person and public links
      Projects and image imports
    Static rendering
      Page shell
        Home
          Range, Work and Approach
        Case study template
          Opening and contribution
          Vision, Transfer or Position
          Evidence and next study
        Error page
      Sitemap and robots
    Checks
      Astro diagnostics
      Production reference checks
      Browser and accessibility review
    Distribution
      Feature branch
        dev review
          Accepted main
            Manual Pages workflow
              Validate against Pages URL
              Upload dist
              Owner approval
              Publish over HTTPS
```
