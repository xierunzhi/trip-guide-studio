# Dining recommendation module

## Route-first selection

Choose candidates inside the day's actual meal area. Do not create a long detour for fame unless the user explicitly accepts it.

For each major meal area provide 3–5 candidates:

- one strong local-specialty option
- one low-risk or lighter option
- one queue/closure backup
- optional breakfast, late-arrival, vegetarian, allergy-aware, or group-friendly option

## Research signals

Use current map/review data for:

- exact location and route fit
- operating status and meal hours
- price range
- queue and reservation risk
- parking/transit access
- repeated taste/value complaints

Use Xiaohongshu for:

- recent experience
- environment and portion appearance
- ordering tips
- tourist-trap or hype signals

Record `researchedAt` and confidence.

## Candidate fields

- name
- meal type and area
- representative dishes
- price basis
- why it fits this day
- dietary/spice suitability
- queue, parking, detour, and closure caveat
- coordinates
- navigation/review/Xiaohongshu links
- research date

## Recommendation language

Use “candidate,” “fits when…,” and “backup.” Avoid guaranteed claims, rankings without evidence, and promotional copy. Restaurants are map overlays and never driving waypoints.
