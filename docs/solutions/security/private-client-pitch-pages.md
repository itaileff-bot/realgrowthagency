---
module: for/[slug], middleware, api/pitch
tags: [access-control, cookies, robots, noindex, ses, rate-limit, evidence]
problem_type: best_practice
---
# Private client pitch pages (`/for/<slug>`)

First pitch: `/for/halkin`. A new pitch is one typed file in `src/content/pitches/<slug>.ts`
plus an entry in `PITCH_ACCESS_JSON`. No registry to edit.

## Decisions
- Access is an HMAC check in `src/middleware.ts` (Web Crypto, edge-safe). `?token=` sets an
  HttpOnly cookie and redirects to the clean URL; a wrong token is stripped and sets nothing.
  Without a cookie the page renders only a passphrase gate, with no pitch content in the HTML.
- Only hashes live in env (`PITCH_ACCESS_JSON`), keyed by `PITCH_COOKIE_SECRET`. Plain token and
  passphrase come from `npm run pitch:credentials -- <slug>`, run locally. With either variable
  missing, every pitch stays locked.
- Rotating `PITCH_COOKIE_SECRET` signs every visitor out. Rotate a single token by changing its entry.
- The unlock route is rate limited per IP only. A limit shared across all visitors would let a
  stranger lock the real recipient out. That was a review finding, fixed.
- Pitch responses carry `private, no-store` and `X-Robots-Tag: noindex, nofollow`. `/for/` is also
  disallowed in `robots.txt`. This differs from `/proposals/`, which is deliberately not disallowed
  for search crawlers. Here the pages are gated, so there is nothing to read or de-index.
- Evidence files belong in `pitch-evidence/<slug>/`, outside `src/`. Under `src/content/pitches/`
  the dynamic import in `loadPitch` would bundle them. They are served only by
  `/api/pitch/asset/<slug>/<file>`, which needs the cookie and answers every refusal with 404.
- Enquiries go to `/api/pitch/enquiry`, not the FormSubmit relay, so the lead can carry
  `source: pitch-<slug>` and the SES `MessageId` can be logged. SES accepting a message is not
  proof of delivery. Confirm arrival in a real inbox.
- Visitor text in logs is limited to function, failing field name and error category.

## Gotchas
- The sender is whatever `SES_FROM_EMAIL` holds. It is not hardcoded.
- The access cookie uses `Path=/` because the page and its API routes live under different paths.
- Pitch copy must only state what a dated capture supports. Rankings were captured in a signed-out
  browser. A search-API check disagreed with it and was withdrawn.
