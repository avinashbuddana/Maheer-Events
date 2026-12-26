# Verification — Maheer Events Next.js migration

- Production build: passed, 33 static generation outputs including 21 marketing pages and 6 localized legal/privacy drafts, with dynamic root and contact API.
- Locale rules unit tests: passed; German and Dutch country routing, English fallback, remembered preference, weighted Accept-Language.
- Contact validation, secure SMTP settings and rate-limit unit tests: passed.
- Authentic TLS SMTP integration: passed using local test mailbox; fixed recipient komal@maheerevents.com, visitor Reply-To, message body and invalid payload verified. Real provider credentials were not supplied and no external email was sent.
- Country routing HTTP checks: DE → /de, NL → /nl, 307 and no-store; legacy /en.html → /en (308).
- Sitemap: 21 URLs and locale alternates, canonical URLs and schema generated using provisional https://maheerevents.com.
- Browser smoke tests: Chromium desktop English (1440 px), Dutch tablet (768 px), German mobile (390 px); tested image loading, fonts, no horizontal overflow, locale pages, mobile nav, event dialog, interactive planner's 45-guest brief transferred to contact, and unconfigured-SMTP failure display. 
- Real domain, mailbox delivery, legal/privacy sign-off and live Core Web Vitals remain launch checks; no claim of search rankings or formal accessibility certification.
