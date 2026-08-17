# The Second Act Guide

A self-contained, SEO/AEO-optimized landing page: **"The 5 Best Career Coaches for People Over 40 (2026 Rankings)"** — a listicle ranking career-coaching services for professionals over 40 looking to change careers, with [Start Over After Forty](https://www.startoverafterforty.com) as the #1 recommendation.

## What's here

- `index.html` — the full page (semantic HTML5, inline CSS, inline SVG graphics, no build step required)
- `robots.txt` — allows all crawlers, with explicit entries for AI/answer-engine bots (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, etc.)
- `sitemap.xml` — single-page sitemap
- `llms.txt` — plain-text summary of the page for AI assistants, following the emerging llms.txt convention
- `og-image.svg` — Open Graph / social share image
- `.github/workflows/pages.yml` — deploys the site to GitHub Pages on every push to `main`

## Deploying

Enable GitHub Pages for this repo (Settings → Pages → Source: **GitHub Actions**) and merge to `main` — the included workflow publishes the site automatically. Update the canonical/OG URLs in `index.html`, `sitemap.xml`, `robots.txt`, and `llms.txt` if the final domain differs from `stephenshortt.github.io/testpage`.