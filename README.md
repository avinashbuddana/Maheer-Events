# Maheer Events — Next.js production project

A native Next.js App Router migration of the client-approved Maheer Events V3 website. All original visual assets, typography, maroon/cream brand treatment, editorial hero, procedural floral atelier, gallery, service scopes and interactive virtual décor studio have been preserved. The former static enquiry preparation flow has been replaced with a real server-side SMTP contact endpoint.

## Run locally

**Requirements:** Node.js 20.9 or later (Node.js 24 recommended), npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Visit http://localhost:3000. The canonical origin defaults to `https://maheerevents.com` (`lib/site.js`); set `SITE_URL` only to override it. For staging, set `SITE_NOINDEX=true`. The contact form will display a localized failure until real SMTP is configured; it never reports success for an unconfigured backend.

For a production build:

```bash
npm run build
npm start
```

The start script loads local environment files, copies static assets into the standalone server bundle and starts on port 3000 (override via PORT and BIND_HOST). The canonical origin and robots policy are evaluated at build time: rebuild after changing them. Runtime SMTP variables can be set independently.

## Languages and routes

| Locale | Homepage | Wedding page |
|---|---|---|
| English | /en | /en/wedding-floral-design |
| Deutsch | /de | /de/hochzeitsfloristik-dekoration |
| Nederlands | /nl | /nl/bruiloft-decoratie-bloemen |

All six categories (weddings, engagements, birthdays, henna night/ceremony, showers, corporate events) have unique editorial pages in all three languages. Each language also has a dedicated 3D design studio page (`/en/3d-event-design-studio`, `/de/3d-eventdesign-studio`, `/nl/3d-event-designstudio`). There are 24 marketing/SEO pages, plus 6 localized privacy/legal draft pages.

The studio (`components/Studio.jsx`, `public/assets/studio.js`, `public/assets/venue.js`) is shared by the homepage and the studio pages. Shared design links keep the design in the URL hash, so it is never sent to the server or indexed; `public/assets/share.js` validates it.

On the bare root `/`, a temporary redirect uses:
1. A previously selected language preference (cookie `maheer_locale`).
2. Country provided by the hosting edge: DE → German, NL → Dutch, other recognized countries → English.
3. Browser Accept-Language if country is unavailable.
4. English fallback.

Explicit locale links are always accessible and never overridden by country detection. All switchers preserve the service or legal page. No external IP-location API is used. Configure your trusted edge to inject `CF-IPCountry`, `X-Vercel-IP-Country`, `CloudFront-Viewer-Country` or `X-Country-Code` and prevent client spoofing if needed. Root redirects are non-cacheable. Legacy HTML URLs receive permanent redirects to corresponding locale URLs, preserving existing traffic.

## SMTP configuration (required for live contact)

Set the following server-only environment variables on your host; do not commit `.env.local`.

```dotenv
SITE_URL=https://maheerevents.com
SITE_NOINDEX=false
SMTP_HOST=smtp.your-provider.example
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-smtp-user
SMTP_PASS=your-smtp-password-or-app-password
SMTP_FROM=Maheer Events <verified-sender@example.com>
```

Use the actual authorized sender from your SMTP provider. For implicit TLS use port 465 and SMTP_SECURE=true. Port 587 uses required STARTTLS. The recipient is **fixed server-side** to `info@maheerevents.com`. The validated visitor email is used as Reply-To so Komal can respond directly. Phone: +49 163 1759541, linked in the contact section and footer.

Form fields: name, email, optional phone, event type, date, guest count, venue, estimated budget, message and privacy acknowledgement. The virtual styling tool and service scope dialogs can prefill the form. The endpoint validates payload size, type, dates, guests and email; blocks cross-origin browser requests, includes a honeypot, applies a bounded per-instance rate limit and requires encrypted SMTP. It sends only after an actual submit, displays localized success/error messages, and does not save enquiry contents in an application database. No credentials are exposed to the client; no personal enquiry details are written to application logs.

SMTP acknowledgement means the provider accepted the message, not guaranteed delivery to the inbox. Configure SPF, DKIM and DMARC with your mail provider and test inbox delivery. Configure the proxy to overwrite client IP headers; for multi-instance hosting enable additional shared rate limiting (e.g., at the edge). No CAPTCHA or marketing tracker is enabled by default.

## SEO and performance

- Statically pre-rendered, crawlable Next.js routes with localized HTML lang, distinct page titles/descriptions, H1s, meaningful copy and internal links.
- Self-canonical URLs, reciprocal hreflang for EN/DE/NL and x-default (English), XML sitemap at /sitemap.xml, robots.txt, Open Graph and Twitter metadata.
- Organization, WebSite, WebPage, Service and BreadcrumbList JSON-LD grounded in known business data; no fabricated address, reviews or rankings.
- Local WebP images, responsive hero sources, corrected local font paths, lazy gallery images, progressive enhancement, reduced-motion support and mobile navigation.
- 3D engine loaded only when required. The existing virtual studio is a local rule-based concept planner, not a live AI model; disclosure and fallback retained.
- FAQs, visible direct contact methods, service-specific enquiry CTAs, privacy and legal page links, and security response headers.

With `SITE_NOINDEX=true`, marketing pages are noindex and the sitemap is empty. Legal drafts remain noindex until details are completed. Search engine rankings cannot be guaranteed. After launch, verify the site in Google Search Console and Bing Webmaster Tools, submit the sitemap, inspect the localized pages and measure Core Web Vitals on the live host.

## Deployment options

Deploy as a Node.js web service (for example on a VPS, Render, or a compatible Next.js hosting platform). Static-only hosting cannot run the SMTP endpoint or geo redirect. A reverse proxy/CDN can provide TLS, DNS and the country header. Ensure the host allows outbound connections to the SMTP server/port.

**Docker:**

```bash
docker build --build-arg SITE_URL=https://maheerevents.com -t maheer-events .
docker run --env-file .env.local -p 3000:3000 maheer-events
```

**Node server:** use `npm ci`, set build-time SITE_URL, `npm run build`, and `npm start`. Set the SMTP variables securely in the host environment. Confirm the domain/DNS and HTTPS, then smoke-test all three languages and submit a genuine test enquiry to Komal with permission.

## Before going live

The client-approved imagery was retained as concept imagery, not represented as real completed events. Replace with authorised client photography as available. Obtain and confirm the registered legal business name, legal form, business address, representative, registration/VAT details, SMTP and hosting providers, privacy basis and retention policy, any international processing, and the required notices applicable to the business. The supplied localized privacy and legal pages are **drafts**, not legal advice or a compliance certificate. No analytics/advertising integrations were added; review consent requirements before adding them. Configure real SMTP and verify mailbox delivery.

## Project structure

- `app/[locale]`: localized layouts, home and service routes.
- `components/`: shared React header/footer, native form, SEO/page wrappers, legal pages, client interaction loader.
- `content/`: native React JSX pages, localized copy and route mapping; edit these directly.
- `lib/`: metadata/schema, locale rules, contact validation and SMTP configuration.
- `app/api/contact/route.js`: server-only SMTP endpoint.
- `public/`: original image/logo assets, CSS, licensed fonts, original 3D and motion modules.
- `proxy.js`: locale selection.
- `tests/`: automated validation and local TLS SMTP test.
- `scripts/migrate.py`: one-time native JSX migration helper for the approved source ZIP (requires Python/lxml; not needed for build or everyday edits). Do not rerun over subsequent JSX content edits without reviewing differences.
- `docs/previews/`: actual local desktop, mobile and tablet screenshots.

## Verification

```bash
npm test
npm run build
npm run test:integration 
```

The SMTP integration test creates a temporary, local authenticated TLS SMTP sink (requires openssl), runs the actual Next.js server, verifies the recipient, Reply-To and message, and confirms invalid inputs are rejected. It never sends email to a real external address. Build with production SITE_URL to verify SEO and use a staging SITE_NOINDEX setting for review deployments.

See docs/TEST_REPORT.md for completed verification.
# Interactive 3D homepage hero

The homepage uses `components/hero/HeroSection.tsx` and the locally bundled Three.js renderer in `public/assets/hero-scene.js`. CSS handles the entrance animation. No additional runtime packages are required. The SVG fallback appears when WebGL is unavailable or reduced motion is enabled.

## Add a theme

Add its copy and ID in `components/hero/themes.ts`, update the switcher, and add its geometry and animation to `public/assets/hero-scene.js`. Add a matching illustration in `SceneFallback.tsx`.

## React Three Fiber version and GLB models

The optional React Three Fiber scene components are in `components/hero/r3f/` and are excluded from the active build. They require `three`, `@react-three/fiber`, `@react-three/drei` and their TypeScript types. Install compatible versions before wiring `r3f/Scene3D.tsx` into the hero. Remove the directory from the TypeScript exclusion when enabling it.

To replace placeholder geometry in the Fiber version, place a model in `public/models/`, import `useGLTF` from Drei and render `<primitive object={useGLTF("/models/wedding.glb").scene} />` in the relevant scene. Center and scale the model to fit the stage.
