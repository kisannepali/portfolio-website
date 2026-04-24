# Dr. Rajesh Sharma — Medical Practice Website

A production-ready, statically-exported medical practice website.

**Stack**: Next.js 16 · TypeScript · Tailwind CSS v4 · MDX · Framer Motion · Formspree

## Quick Start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # generates /out for GitHub Pages
```

## Customize

All editable info lives in **`src/config/site.ts`** — doctor name, credentials, contact details, services, stats, social links, and Formspree endpoint.

## Content (MDX Files)

| Directory | Purpose |
|---|---|
| `content/articles/` | Blog articles |
| `content/guidelines/` | Clinical treatment guidelines |
| `content/diagnostics/` | Diagnostic criteria & scoring systems |
| `content/presentations/` | Conference presentations |

### Add an Article

Create `content/articles/my-article.mdx`:

```yaml
---
title: "Article Title"
date: "2026-04-20"
category: "Cardiology"
excerpt: "Brief description."
featured: false
image: ""
tags: ["tag1", "tag2"]
---
Article body in Markdown/MDX.
```

### Add a Scoring Calculator

In your diagnostic MDX frontmatter, add `interactive: true` plus `criteria` and `interpretations` arrays — see `content/diagnostics/cha2ds2-vasc-score.mdx` for a complete example.

### Add a Presentation Embed

Set `embedUrl` in the presentation frontmatter to the iframe `src` from Scribd or SlideShare. For PDF, set `pdfUrl` to a path under `/public/presentations/`.

## Contact Form

1. Sign up at [formspree.io](https://formspree.io)
2. Create a form and copy the endpoint
3. Paste into `formspreeEndpoint` in `src/config/site.ts`

## Doctor Photo

Save your photo as `/public/images/doctor.jpg` (400×400px+ recommended).

## GitHub Pages Deployment

1. Push repo to GitHub
2. **Settings → Pages → Source: GitHub Actions**
3. Every push to `main` auto-builds and deploys

### Custom Domain (.gov.np)

1. Update `public/CNAME` with your domain: `www.yourdomain.gov.np`
2. GitHub **Settings → Pages → Custom domain** → enter same domain
3. DNS: add CNAME record `www → YOUR_USERNAME.github.io`
4. Wait 24–48h for propagation

## Available MDX Components

```mdx
<Callout type="info|warning|tip|danger" title="Optional Title">
  Content here
</Callout>

<Accordion title="Collapsible Section">
  Content here
</Accordion>

<MedicalDisclaimer />
<MedicalDisclaimer audience="professional" />
```
