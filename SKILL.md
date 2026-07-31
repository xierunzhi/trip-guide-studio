---
name: trip-guide-studio
description: Create, revise, validate, and publish practical travel guides for any destination or transport mode. Use when the user asks to plan a trip, build an itinerary or interactive map, decide clothing from dated weather, generate packing and shared-purchase checklists, identify ticket/reservation tasks, research Xiaohongshu scenic/photo notes and sources, recommend route-compatible dining, adapt a plan during travel, archive a completed trip, or release a privacy-safe public guide.
---

# Trip Guide Studio

Build a decision-ready travel companion, not a rigid timetable. Weather, current location, fatigue, closures, hunger, and safety may override the reference plan.

## Load only the needed references

- Read `references/planning-framework.md` for any new or revised itinerary.
- Read `references/weather-packing.md` when dates, forecasts, clothing, or luggage are involved.
- Read `references/checklist-reservations.md` for packing, shared purchases, tickets, and booking tasks.
- Read `references/xhs-scenic-research.md` when researching Xiaohongshu sources or photo-friendly scenery.
- Read `references/dining-research.md` when adding food candidates.
- Read `references/data-model.md` before editing `plans.js` or generating a map site.
- Read `references/publication-safety.md` before a public release.
- Read `references/example-qinggan.md` only when the Qinghai–Gansu case is relevant or an end-to-end example is needed.

Use `assets/editorial-map/` as the reusable map interface. Its Qinghai–Gansu content is an example dataset, not the Skill's geographic scope.

## Required modules

Every complete guide must contain:

1. **Route** — realistic daily geography, transport, buffers, alternatives, and stop decisions.
2. **Weather → clothing** — dated forecast or climate baseline translated into layers, rain/sun/wind protection, footwear, and refresh time.
3. **Checklist** — personal items, shared purchases, documents, electronics, health/safety, and activity-specific gear.
4. **Reservations** — must-book, recommended, walk-in, and verify-later items with official channels and deadlines.
5. **Scenery + Xiaohongshu** — explain what is visually distinctive and attach 1–3 representative photo/experience notes when available.
6. **Dining** — 3–5 route-compatible candidates for each major meal area, including a low-risk backup.

Do not silently omit a module. If evidence or dates are missing, render it as pending with the exact next check.

## Workflow

### 1. Establish constraints

Confirm or infer:

- dates and immovable flight/train/vehicle times
- start, end, lodging areas, and transport mode
- people, drivers, mobility, children/older travelers, dietary needs, and luggage
- pace, budget, must-see items, exclusions, and tolerance for queues or early starts
- private, group-shared, or public output

Ask only questions that materially change the route. Continue with labeled assumptions for non-blocking gaps.

### 2. Design the route

Apply `references/planning-framework.md`.

- Group by geography; avoid crossing the same city repeatedly.
- Give each day one main area or one reservation-heavy anchor.
- Protect arrival and departure days.
- Add realistic transfer, parking, queue, meal, and recovery buffers.
- Mark weather-dependent and easy-to-cut items.
- State what was removed and why.

### 3. Build the five decision modules

- Fetch weather when dates are inside a reliable forecast window; otherwise use climate ranges and schedule a refresh.
- Derive clothing and packing from actual daily exposure, not from destination stereotypes.
- Generate deduplicated personal and shared checklists.
- Research reservation rules from official sources; use social sources only for operational warnings.
- Research each major scenic stop on Xiaohongshu and summarize the visual value, light/season, viewpoint, crowd/access, and safety.
- Research dining by the day's actual area and time; never bend the route around a famous restaurant without explicit approval.

Record URLs, `researchedAt`, and confidence. Never invent a post, price, opening hour, reservation rule, or forecast.

### 4. Build the interactive guide

Create a working copy:

```powershell
python scripts/scaffold_site.py --output <output-directory>
```

Edit `plans.js` first. Preserve:

- `window.TRIP_SHARED`
- `window.TRIP_PLANS`
- optional runtime `window.TRIP_MAP_CONFIG`

Keep this hierarchy:

1. Route library
2. Overview / Daily itinerary / Preparation
3. Day
4. Route / Meals
5. Weather / Checklist / Shopping / Reservations / Budget / Sources

Keep content usable when the primary map provider or weather endpoint fails.
Never copy a user's map key or security secret into the Skill, example data, or public repository. Follow `README.md` for optional AMap setup; no AMap configuration must still yield a usable Leaflet fallback.

### 5. Validate and publish

Run:

```powershell
node scripts/validate_trip_data.mjs <site-directory>/plans.js
```

Also syntax-check JavaScript, test mobile/desktop layouts, inspect external links, and apply `references/publication-safety.md`. A formerly private project should be exported to a clean repository without old Git history.

## Quality rules

- Translate information into decisions: “what to wear,” “what to book,” “what to cut,” and “where to eat.”
- Distinguish official facts, social experience, inference, and unresolved uncertainty.
- Use representative Xiaohongshu notes without copying long text or treating one post as fact.
- Recommend safe photo positions; never normalize road-center photos, restricted access, cliff-edge posing, trespass, or unsafe drone use.
- Keep lodging generic in public guides.
- Show research and forecast timestamps.
- Give the traveler permission to skip.

## Output contract

Lead with the recommended route and trade-offs. Then deliver:

- daily plan and alternatives
- daily weather-linked clothing guidance
- personal checklist and shared purchase list
- reservation table with status/deadline/channel
- scenic explanations with representative Xiaohongshu note links
- dining candidates and backups
- budget basis
- sources, update time, and final recheck list

Do not call a guide perfect, complete, or universally safe.
