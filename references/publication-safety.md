# Public release safety

Run this checklist before publishing a site, ZIP, Skill, or repository.

## Lodging and advertising

- Replace hotel, homestay, guesthouse, apartment, and booking-platform names with a city/district lodging area.
- Remove exact lodging addresses, aliases, phone numbers, room types, booking codes, prices tied to one merchant, and navigation links.
- Make former lodging points approximate and non-navigable.
- Add a disclosure: lodging areas are for route structure, not merchant recommendations.
- Present restaurants as dated candidates with trade-offs, not guaranteed recommendations.
- Remove affiliate, referral, campaign, and unnecessary share-token query parameters.

## Personal and operational privacy

- Remove traveler names, personal phone numbers, email addresses, IDs, plates, order numbers, QR codes, and ticket screenshots.
- Remove exact home, lab, dormitory, pickup, and private meeting locations.
- Review image metadata and screenshots for notifications or account avatars.
- Replace fixed private arrangements with reusable decision rules.

## Secrets

- Never commit map security codes, API secrets, Cloudflare secrets, passwords, cookies, or `.env` files.
- A browser map key may still require domain restrictions and quota controls.
- Keep server-side configuration separate from public assets.
- Do not redistribute the author's AMap key. Require every publisher to apply for and monitor their own quota.
- Prefer AMap's server-proxy security mode for public deployments; keep `securityJsCode` out of browser code.
- Search the final export for `key`, `secret`, `token`, `password`, common phone formats, and known private strings.

## Git history

Deleting data from the current files does not delete it from old commits.

For a formerly private project:

1. Export only the sanitized working tree.
2. Exclude `.git`, local caches, deployment state, and editor history.
3. Create a new public repository from the clean export.
4. Run secret scanning before the first push.

Do not rewrite an existing repository's history without explicit owner approval.

## Accuracy and liability

- Show research/update dates.
- Mark prices, opening hours, roads, weather, and reservations for last-minute review.
- Prefer official links for safety and access.
- Avoid “guaranteed,” “must be open,” or “works for everyone.”
- State that altitude response and road safety override the itinerary.

## Final searches

Search all text files for:

```text
酒店|民宿|客栈|宾馆|公寓|度假村
password|secret|token|api[_-]?key
1[3-9][0-9]{9}
xsec_token|share_id|utm_|ref=
```

Inspect every remaining match. Some generic words are acceptable; specific merchants, credentials, and personal data are not.
