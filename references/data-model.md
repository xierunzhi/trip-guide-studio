# 网页字段与示例

先读 `assets/editorial-map/plans.js`。它给出了能运行的最短结构。只向工作副本写入数据，不把示意点当成真实地点。文件是 JavaScript，保留 window.TRIP_SHARED 和 window.TRIP_PLANS 两个赋值，使用纯数据，禁止拼入外部脚本。只用实际查证的 http 或 https 资料链接。

## 结构与地图

- TRIP_SHARED 存放 researchDate（餐饮调研）、itineraryUpdatedAt（行程更新）、meals、scenicNotes、checklist 和 sources。无查证记录填“待核实”。checklist 是分组数组，每组含 title、items，每项含 id、text。
- TRIP_PLANS 是路线数组。用唯一、稳定的英文短 ID 区分不同旅行。meta.days 应等于 days 数量。meta.updatedAt 用于天气缓存，改日期或地点时一并更新。overview.sections 为数组，包含 label、title、copy。
- 每日必须有 id、label、title、subtitle、route、drive（当天交通说明）、routeMode、routeStops 和 mealRefs。reminders 是 {title, copy} 数组，alternatives 是文字数组。
- 每天至少两个路线点。路线点 id 在同一计划的所有天内唯一，lat、lng 采用 WGS84 数字。使用 name、kind、time、desc 和可选的 detail、reserve（官方链接）、scenic。kind 可为 start、end、spot、stop、transport、rail、supply 或 hotel。公开住宿只写片区，用片区中心点、locationPrecision:'area'、navigable:false、driveVia:false。禁止添加餐厅到 routeStops。
- routeMode 使用 local（步行、地铁或市内公交，只标点）、rail（站点示意）、drive（自驾）。mixed 专指铁路和驾车组合，提供 driveStopIds 和 railStopIds，各至少引用当天两个有效点，另可列 transferStopIds。复杂驾车可显式给出 driveLegs，每段为当天至少两个路线点 ID，避开无关途经点。
- 不设 overviewMarkers 时总览展示每日路线点。长行程可提供精选点数组。需要总览连线时，mapSegments 为驾车分段，railSegments 为铁路分段。每段为至少两个带 lat、lng 的点对象，不能只给 ID。无高德配置时线段仅作位置示意。

## 日期与天气

若已定日期，每天同时填写以下字段，dateISO 必须唯一。weather 是查询地点。网页按天取预报，超出窗口只显示待更新提示。将静态穿衣建议和天气变化预案写入 packingGuide 和每日 reminders。日期未定则同时省略 dateISO 和 weather，不拼造日期。

```js
dateISO: "2027-04-10", date: "4月10日", dateShort: "4/10",
weather: {name: "上海市区", lat: 31.23, lng: 121.47, decision: "有雨时缩短户外步行"}
```

## 餐饮和景色

在 TRIP_SHARED.meals 里以 ID 为键建立餐厅目录。餐厅 id 和键相同，包含 name、city、mealType、area、lat、lng、price、dishes、verdict、caveat、tags、researchedAt 和 confidence。按需补 researchUrl、dianpingUrl、xhsUrl。day.mealRefs 引用 0–5 个有效 ID，目标 3–5 个。缺证据时用 [] 和 mealNote 写明待查片区、时间及关键词。

路线点可含 scenic 对象，提供 title、summary、features（文字数组）、best、stay、condition 和 noteRefs（笔记 ID 数组）。在 TRIP_SHARED.scenicNotes 中以 ID 为键，记录 id、title、author、url、showcase、publishedAt、researchedAt。只写已核实的 https://www.xiaohongshu.com/ 站内直链。无直链时用 noteRefs:[] 并填写 scenic.noteSearch 作为搜索词。

## 准备与来源

- 每条路线的 packingGuide 和 shoppingList 结构见模板。行李采购页需要非空 shoppingList。购物项 id 必须唯一。清单勾选按路线 ID 在当前浏览器单独保存。
- reservations 数组的每项写 status、title、copy、researchedAt，能核实官方入口时填 url。明确待复核项。
- budget 含 scope、rows、total、totalNote、note。每行含 name、amount、basis。
- TRIP_SHARED.sources 是以 ID 为键的对象，值为 {title, note, url}。在 note 写明核实时间、证据与局限。来自用户的约束和待核实项可省略 url。计划的 sourceIds 必须引用存在的来源。
