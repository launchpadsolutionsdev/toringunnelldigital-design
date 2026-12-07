# CLAUDE.md — Torin Gunnell Digital, Design

Project context for Claude Code. Read before writing code.

## What this is
The web design and custom software portfolio for **Torin Gunnell Digital**, served at
**design.toringunnelldigital.com**. It is a sister site to the wedding film site
(www.toringunnelldigital.com, separate repo `toringunnelldigital`). Hand-coded static
HTML/CSS/JS, no build step.

Torin builds via Claude Code without a traditional programming background: explain
commands and decisions plainly, keep commits small, and say explicitly when something
needs his action outside the editor (DNS, Render dashboard).

## Positioning and voice
- Headline: "Websites and custom software for businesses that want to look bigger than they are."
- One person: design, code and film. Never "our team" or "agency". "Studio" is fine.
- First person ("I") in body copy. Plain words. No "solutions".
- Only state facts Torin has confirmed. Do not invent client results, numbers or quotes.
- Get client permission before naming a client or showing their work.

## Design system (the wedding site's ingredients, inverted)
- Background `#1c1a17` (ink), text `#f4efe7` (paper), brass accent `#b8976a` on dark
  (`#9a7b4f` on the paper CTA band). Brass stays a whisper: italics, numerals, hairlines.
- Jost (300/400/500) leads for headings and UI. Cormorant Garamond italic is the accent
  for the emotional half of a headline only.
- Square corners, hairline rules, no drop shadows. Client work supplies the colour.
- Motion: fade/translate on scroll, header hides on scroll down. `cubic-bezier(.4,0,.2,1)`,
  about .4s. Respect `prefers-reduced-motion`.
- One paper band per page (the closing CTA).

## Structure
```
/index.html          Home: hero, work (Sites / Products), services, process, about, CTA
/styles/style.css
/js/scripts.js
/TGD_logo.svg, favicons
/robots.txt
```
Planned: `/work/<slug>/` case study pages, a contact form (Formspree or Basin).

## Media
No heavy media in Git. Screenshots go to Cloudflare R2 and are referenced by URL;
video goes to Vimeo. The work tiles are typographic placeholders (`.poster`) until
real screenshots exist.

## Hosting and launch
- Render static site, deploys from `main`. Land every commit on `main`.
- **Staging is `noindex`** (meta tag in each page's `<head>`).
- Launch checklist: add CNAME `design` → the Render hostname in DNS; add the custom
  domain in Render; **remove the `noindex` meta tag**; add `sitemap.xml` and a Sitemap
  line in `robots.txt`; add the subdomain in Google Search Console.

## Open items
- Confirm what Harbour and Northstar are, and whether each client can be named.
- Confirm whether the Lightspeed buyer and price can be stated publicly.
- Real screenshots for all six projects.
