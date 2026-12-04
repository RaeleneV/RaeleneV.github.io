# RvD — Professional portfolio

Live site: https://raelenev.github.io/

Static HTML, shared CSS and JavaScript, GitHub Pages, GitHub Projects via Vercel proxy. The homepage prioritises selected case studies; six academic year pages and the personal page preserve the archive. Six tailored PDF CVs use the same burgundy, teal and midnight identity on a print-friendly white background.

## Local development
Run `python -m http.server 8000` in this directory and open http://localhost:8000. Deploy the contents of this directory to the existing GitHub Pages repository root. Preserve existing project media in assets/images when merging.

## Architecture
Browser → static pages / shared CSS / JS → Vercel proxy → GitHub Projects API. The snapshot loads near the viewport, validates responses, times out and supports retry. Backend code was not supplied; verify token scope, pagination, CORS, rate limiting and public task visibility before deployment.

## Maintenance and outstanding evidence
Case studies are based on supplied CVs; evidence lists identify real screenshots and documents to add, not fabricated examples. Original academic media placeholders are retained. Add consent-cleared, redacted project evidence and original image assets where applicable. Test keyboard navigation, mobile layouts, both themes, PDF downloads and the deployed API. The supplied source had no standalone project images; embedded artwork and logo were recovered and externalised. Public CVs omit the phone number for privacy; add it to private application copies if desired.

## Hero artwork
The homepage uses background-only parallax on desktop when reduced motion is not requested. Academic and personal banners share the homepage hero.webp artwork with static backgrounds. The Kanban section has no parallax.
