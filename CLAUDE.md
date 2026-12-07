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

## Design system (deliberately unlike the wedding site)
Torin asked for white space, a more creative feel and colourful gradients. Do not drift
back toward the wedding look (no paper/ink/brass palette, no serif, no square corners).
- **White** `#ffffff` background, near-black `#0a0a0a` text, lots of empty space.
- **Signature gradient** blue `#0a84ff` → violet `#7d4cff` → pink `#e8509d` → orange
  `#ff7e29` (`--grad`). Used on: one word per headline (`.grad-text`), the soft blurred
  glow behind the hero and contact sections (`.glow`), dots, hover states, the footer
  wordmark. Each work card gets its own two-colour gradient (`--panel`).
- Body text always sits on white or near-white; never put small text on a strong gradient.
- **Type:** Bricolage Grotesque for everything (headings weight 500, tight tracking),
  DM Mono for small uppercase labels and tags.
- **Shapes:** pill buttons, rounded cards (`--radius`), hairline `#e7e7e7` rules.
- **Motion:** playful but light: marquee, spinning badge, drifting glow, cards that
  straighten on hover, fade-up on scroll. All of it stops under `prefers-reduced-motion`.
- The window drawings in the work cards (`.mock`) are illustrative placeholders until
  real screenshots exist.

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
video goes to Vimeo. The work cards use drawn placeholders (`.mock`) until real screenshots exist.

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
