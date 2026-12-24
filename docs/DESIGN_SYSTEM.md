# Design system

The home page reads like a field guide. A single ridge connects three products concerned with local operation, unreliable links and personal data. Its numbered stops are ordinary links. Each project name stays visible. The entire label and pin form one link. Focus, press and hover change the label contrast. The gallery repeats the numbers so the artwork is never the only way to navigate.

See the [six design references and research limits](REFERENCES.md). The composition, mark, route and illustrations belong to this project.

## Day and night

The paper palette keeps the visual character of the approved work. At night the same image uses a screen blend on a blue-black background. Warm markers, pale lettering and fine contour lines carry the route through to the map. The fictional terrain SVG inherits the embedding color scheme. Preserve the original colors of all product screenshots and evidence, including light interfaces on dark pages.

Default to the system appearance. The optional button is a native toggle with an accessible pressed state. Use the tokens in `src/styles/night.css` for overrides. Check every panel with a fixed background against both palettes. Keep navigation usable with the button hidden when scripts are disabled.

## Foundation

- Edit shared tokens in `src/styles/global.css`. Paper `#f9f8f4`, ink `#1b1b19`, vermilion `#f44817`, darker rust `#b33712` for legible small accents. Dark panels use lighter text.
- The local Newsreader file fixes optical size at 42 for the headings and About subheadings. DM Sans handles prose and controls. IBM Plex Mono distinguishes numbering and metadata. The role uses sentence-size DM Sans directly below the name. A smaller, muted line below the introduction identifies the previous engineering role. Keep the job title and company name intact when the line wraps. Keep LinkedIn and View résumé together beside View work. Let the pair wrap below the button on narrow screens. The mark interlocks two S shapes.
- The reading area caps at 1240px and case-study text at 1050px. The home hero stacks at 730px. At 760px, studies stack the introduction above the illustration and move the sync sequence labels inside the two lanes. Shared navigation stays visible.
- The first study pairs a dark illustration with a short introduction. The second leads with a real workspace capture. The third fades a fictional map behind the title. Keep paths clear of the copy. At 660px and below, the Android capture switches to responsive versions of the compact public image. The full-size link opens its original. Both file examples link directly to their original detail images, with native keyboard and touch behaviour. The Selected work heading links directly to the Android release. The three engineering decisions follow project order and link back to each case. Their small diagrams show a data boundary, interrupted connection and last observation.
- Give each project a short gallery summary. In the study, place Project role below the opening. Let diagrams and evidence carry the sequence. Keep test conditions and limits beside the result.
- About me keeps the existing `#about` anchor. Independent work comes first, then two role and date pairs under one employer. On small screens each date sits below its role. The narrow header drops the Contact outline and then its arrow to preserve space for the links.
- Keep movement optional. The trail moves briefly on hover or keyboard focus. All navigation uses links and CSS. Respect reduced motion, preserve 44px marker targets and test the skip link and visible outlines.

## Changing the illustration

The SVG and the source image share a 1536 × 1024 frame. Update the trail and the percentage coordinates in Range together if the image changes. Test 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px. Check that the labels clear the route, remain readable and fit on the paper. Replace the 1200 × 630 social preview if the branding or hero changes. The three 1200 × 630 case previews in `public/previews/` use browser-rendered introductions. Keep the concept and simulator captions visible when replacing them.
