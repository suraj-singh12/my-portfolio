# Before changing this site

Read README.md, docs/STATE.md, docs/ARCHITECTURE.md and docs/CONTENT.md first. For layout, assets or interaction, also read docs/DESIGN_SYSTEM.md. For URLs, tooling, CI or releases, read docs/DEPLOYMENT.md. Check the working tree and preserve unrelated edits.

- Use the public sources in the content guide. Keep private material out of the whole tree, metadata, generated assets, logs and build output. Do not invent achievements or write about unreleased functionality as delivered.
- Keep the site static and navigable without scripts. Extend typed data and existing components. Use the path helpers for all internal URLs.
- Continue the owner-authorized feature/portfolio-v2 migration branch. Preserve legacy main and Firebase hosting. Establish dev only after owner approval of the integration plan. Never publish, push, merge, alter settings or change DNS without explicit authorization.
- Run npm run validate with both the default and a repository-path SITE_URL. Test keyboard focus, reduced motion, JavaScript disabled and small screens. Inspect real captures if the rendering changed.
- Update relevant docs and verification evidence. Never treat a local run as proof of deployment or a simulator as proof of physical acceptance.
