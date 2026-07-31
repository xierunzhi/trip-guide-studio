# Universal map data model

The bundled site is a no-build static application. `plans.js` is the editable content layer.

## Globals

```js
window.TRIP_SHARED = {
  meals: {},
  checklist: [],
  sources: {},
  shopping: [],
  scenicNotes: {}
};

window.TRIP_PLANS = [{
  id: "route-id",
  meta: {},
  overview: {},
  days: [],
  budget: { rows: [], total: "", note: "", scope: "" },
  checklistAdditions: [],
  reservations: [],
  sourceIds: []
}];
```

`window.TRIP_MAP_CONFIG` is optional. Supply it at runtime; do not commit real security secrets.

## Day

```js
{
  id: "d1",
  label: "D1",
  date: "8月8日 · 周六",
  dateISO: "2026-08-08",
  title: "抵达 → 城市中心",
  subtitle: "低强度抵达日",
  route: "交通枢纽 → 住宿片区 → 附近散步",
  drive: "公共交通约60分钟",
  routeMode: "drive",
  routeStops: [],
  mealRefs: ["city-1", "city-2", "city-3"],
  reminders: [],
  alternatives: []
}
```

Use `routeMode` values such as `drive`, `mixed`, `rail`, or `local`.

## Route stop

```js
{
  id: "d1-stop-1",
  name: "城市中心住宿片区",
  lat: 31.2304,
  lng: 121.4737,
  kind: "hotel",
  time: "18:00",
  detail: "只标示城区范围，不推荐具体住宿。",
  locationPrecision: "area",
  navigable: false,
  driveVia: false
}
```

Allowed semantic kinds include `start`, `end`, `spot`, `stop`, `supply`, `transport`, `rail`, and `hotel`.

Rules:

- IDs are unique within their scope.
- Coordinates are finite and valid.
- `kind: "meal"` is forbidden in `routeStops`.
- A service-area placeholder may use `navigable:false` and `driveVia:false`.
- Public lodging area points use `navigable:false`.
- Put ticket/reservation URLs on the relevant stop only when official.

## Meal

```js
{
  id: "xining-1",
  name: "Candidate name",
  city: "西宁",
  mealType: "晚餐",
  area: "城西区",
  lat: 36.61,
  lng: 101.77,
  price: "人均约 ¥70–100",
  dishes: "代表菜",
  verdict: "Why it fits this day",
  caveat: "Queue, parking, spice, or detour warning",
  tags: ["清淡备选"],
  researchedAt: "YYYY-MM-DD",
  confidence: "medium"
}
```

Meals are independent map markers. Never add them to driving waypoints.

## Weather

Attach weather to a dated day only after fetching current data:

```js
weather: {
  location: "目的地",
  summary: "阵雨，昼夜温差大",
  high: 23,
  low: 11,
  precipitation: 45,
  wind: "西北风 3级",
  fetchedAt: "2026-07-17T20:00:00+08:00"
}
```

Label forecasts with update time and treat forecasts beyond the reliable window as planning climate, not fact.

## Checklist state

Keep browser state plan-specific:

```text
trip-guide:<schema-version>:checklist:<planId>
```

When changing keys, migrate once and never merge unrelated plan states.

## Map behavior

- Driving uses only route stops allowed by `driveVia`.
- Meal mode retains the daily route and overlays meal markers.
- Clear old routes, markers, and asynchronous results when plan/day changes.
- Load overview routes in bounded segments.
- Fall back to Leaflet when the primary map provider fails.

## Scenic notes

Store representative Xiaohongshu notes in `TRIP_SHARED.scenicNotes`. Reference them from scenic stops:

```js
scenic: {
  title: "What makes the view distinct",
  summary: "Decision-useful visual explanation",
  features: ["feature 1", "feature 2"],
  best: "Best time/light/season",
  stay: "1–2 hours",
  condition: "Weather, access, crowd, and safety caveat",
  noteRefs: ["xhs-place-1", "xhs-place-2"]
}
```

Each note includes title, author, direct URL, `showcase`, `publishedAt`, and `researchedAt`.

## Reservations

Each plan uses:

```js
reservations: [{
  status: "must-book",
  title: "Attraction or transport",
  copy: "Window, deadline, documents, cancellation, and owner",
  officialUrl: "https://official.example",
  researchedAt: "YYYY-MM-DD"
}]
```

Use only official action URLs.
