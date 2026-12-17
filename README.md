# Yoko Portfolio

A responsive personal portfolio for Yoko, focused on background, skills and contact. The design uses a light paper palette, Japanese-inspired typography, an original inline ink-dragon and mountain illustration, and subtle motion.

## Sections

- Home — exact welcome line and visual introduction
- About — short personal introduction
- Skills — current technologies and areas of interest
- Contact — GitHub profile link

The portfolio intentionally contains **no project showcase, project cards, repository lists, roadmap or timeline**.

## Deploy to Cloudflare Pages

This is a static site with no build step.

- Framework preset: None
- Build command: leave blank
- Build output directory: `/` (repository root)
- Production branch: `main`

For a Git-connected Pages project, connect `zero007008/portfolio` and deploy on pushes to `main`. Cloudflare documents Git integration and build configuration here:

- https://developers.cloudflare.com/pages/configuration/git-integration/
- https://developers.cloudflare.com/pages/configuration/build-configuration/

## Files

- `index.html` — page content and inline illustration
- `style.css` — responsive design and animations
- `script.js` — mobile navigation, reveal effects and petals
- `_headers` — security response headers

No API keys, environment variables, external backend or contact-form secrets are required for the current static version.
