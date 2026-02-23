# Leeds Body Contouring

Production-ready Next.js App Router website for Leeds Body Contouring.

## Stack
- Next.js (App Router)
- TypeScript
- TailwindCSS
- shadcn/ui (Radix primitives)
- MDX content system

## Features
- Data-driven treatment pages from `content/treatments/treatments.json`
- 10-section treatment TOC anchors on each treatment page
- Treatment schema: Service + FAQPage + BreadcrumbList
- MDX blog system with deterministic generator (`50` posts)
- Blog schema: Article + BreadcrumbList
- Global conversion UX: sticky mobile CTA, WhatsApp + Call in header/footer/sections
- Contact form with Zod validation, honeypot, optional Turnstile, API submission and `/thank-you` redirect
- Optional lead delivery via Resend and/or webhook
- Metadata API canonical setup, global JSON-LD, `app/robots.ts`, `app/sitemap.ts`

## Local Setup

1. Install dependencies
```bash
npm install
```

2. Create environment file
```bash
cp .env.example .env.local
```

3. (Optional) regenerate deterministic blog files
```bash
node scripts/generate-blog-content.mjs
```

4. Run development server
```bash
npm run dev
```

## Required Commands
```bash
npm install
npm run dev
npm run build
npm run lint
npm run typecheck
```

## One-command validation script
```bash
./scripts/setup.sh
```

## Environment Variables
See `.env.example`.

### Contact delivery modes
- **Resend email**: set `RESEND_API_KEY` and `CONTACT_TO_EMAIL`
- **Webhook**: set `CONTACT_WEBHOOK_URL`
- If both are set, API sends both.
- If neither is set, API logs server-side and still returns `200` (staging mode).

### Turnstile bot protection
- Set `TURNSTILE_SECRET_KEY` (server) and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (client).
- If secret key is not set, Turnstile validation is skipped.

### GA4 analytics
- Set `NEXT_PUBLIC_GA4_ID` to inject gtag.
- Events emitted:
  - `click_whatsapp`
  - `click_call`
  - `submit_contact_form`
  - `view_treatment_page`
  - `view_blog_post`

## Deterministic Blog Generation
- Script: `scripts/generate-blog-content.mjs`
- Deterministic behavior:
  - Uses a fixed ordered seed list in the script
  - Always writes exactly 50 posts
  - Regenerates frontmatter with stable `date` sequence (`2025-01-01` onward)
  - Standardizes required frontmatter keys:
    - `title`
    - `slug`
    - `description`
    - `date`
    - `primaryKeyword`
    - `cluster`
    - `internalLinks`

## Deployment (Vercel)
1. Push repo to GitHub.
2. Import project in Vercel.
3. Set environment variables from `.env.example`.
4. Build command: `npm run build`
5. Output: default Next.js output.

## Compliance Notes
- Content avoids guaranteed outcomes and misleading before/after claims.
- Footer includes disclaimer:
  - `Results vary by individual. Information on this website is for general guidance and does not replace professional advice.`
