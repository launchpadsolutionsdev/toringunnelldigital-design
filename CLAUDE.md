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
/index.html              Home: hero, work (Sites / Products), services, process, about, contact
/work/<slug>/index.html  One case study per project (six today)
/styles/style.css        All styles; case study styles are the last block
/js/scripts.js
/images/work/            <slug>.webp (card + case study hero), <slug>-2.webp, <slug>-3.webp
/TGD_logo.svg, favicons, /robots.txt
```
- Case study pages share one layout: hero (title, summary, role/type/status), hero
  screenshot, "What it needed", "What I built" list, two more screens, "Built with",
  next project, contact band. Copy a neighbour to add a seventh.
- The header, contact band and footer are repeated in every HTML file. A menu change
  must be made in all seven. Pages under `/work/` use `../../` paths.
- Homepage cards link to their case study; the live-site link lives on the case study.
- Lightspeed wording, set by Torin: "Lightspeed has been acquired." Never name the buyer
  or the price.
- Planned: a contact form (Formspree or Basin).

## Media
- Project screenshots live in `images/work/` as WebP, 1200x750, under about 100 KB each.
  That is the only imagery allowed in Git. Anything heavier goes to Cloudflare R2; video
  goes to Vimeo. Never commit video.
- Screenshots show public pages or demo data only. Never screenshot a real tenant inside
  Harbour, Northstar or Lightspeed: those hold client and donor data. The Northstar
  dashboard image is the fictional "Birchwood 50/50" demo from Northstar's own landing
  page (`src/client/public/landing/command-centre@2x.webp` in the `northstar` repo).
  The Lightspeed image is the app's empty Ask Lightspeed screen, opened locally from
  the `lightspeed` repo with no backend and no customer data.

## The six projects (facts from each repo's README)
- **Selling Thunder Bay** (`sellingthunderbay`): real estate team site, sellingthunderbay.ca.
  Domain not cut over yet; preview is sellingthunderbay.onrender.com.
- **Captured by Cas** (`capturedbycass`): wedding film site for Cassandra Carangi. Still a
  `noindex` draft at capturedbycass.onrender.com.
- **Torin Gunnell Digital** (`toringunnelldigital`): the wedding film site. Live.
- **Lightspeed** (`lightspeed`): AI productivity suite for hospital lotteries and
  charitable gaming. Sold; its Render site is suspended.
- **Harbour** (`harbour`): private, knowledge-grounded AI workspaces for Canadian
  nonprofits. Live at harbourapp.ca.
- **Northstar** (`northstar`): analytics and operations for a charitable lottery program.
  An internal tool for the Thunder Bay Regional Health Sciences Foundation (named at
  Torin's request). Invitation-only. Only ever show its demo data.

## Hosting and launch
- Render static site, deploys from `main`. Land every commit on `main`.
- **Staging is `noindex`** (meta tag in each page's `<head>`).
- Launch checklist: add CNAME `design` → the Render hostname in DNS; add the custom
  domain in Render; **remove the `noindex` meta tag**; add `sitemap.xml` and a Sitemap
  line in `robots.txt`; add the subdomain in Google Search Console.

## Open items
- Confirm each client is happy to be shown (Selling Thunder Bay, Cas).
- A contact form.
