#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const file = path.resolve(process.argv[2] || "plans.js");
if (!fs.existsSync(file)) {
  console.error(`Missing plans file: ${file}`);
  process.exit(2);
}

const source = fs.readFileSync(file, "utf8");
const context = { window: {}, console };
vm.createContext(context);
vm.runInContext(source, context, { filename: file });

const plans = context.window.TRIP_PLANS || [];
const shared = context.window.TRIP_SHARED || {};
const meals = shared.meals || {};
const scenicNotes = shared.scenicNotes || {};
// Run the same checks as the map before checking completeness and privacy.
const app = fileURLToPath(new URL("../assets/editorial-map/app.js", import.meta.url));
vm.runInContext(fs.readFileSync(app, "utf8"), context, { filename: app });
const errors = context.window.validateTripData();
const warnings = [];

const unique = (items, label) => {
  const seen = new Set();
  for (const item of items) {
    if (!item?.id) errors.push(`${label}: missing id`);
    else if (seen.has(item.id)) errors.push(`${label}: duplicate id ${item.id}`);
    else seen.add(item.id);
  }
};

const validCoord = (value, min, max) =>
  Number.isFinite(value) && value >= min && value <= max;

unique(plans, "plans");
if (!plans.length) errors.push("No plans found");
if (!Array.isArray(shared.checklist) || !shared.checklist.length) {
  errors.push("Shared checklist module is missing");
}

for (const plan of plans) {
  if (plan.id === "sample-walk") warnings.push("示例尚未替换，请勿作为真实行程交付");
  if (!Array.isArray(plan.overview?.sections)) errors.push(`${plan.id}: missing overview.sections`);
  for (const id of plan.sourceIds || []) {
    if (!shared.sources?.[id]) errors.push(`${plan.id}: unknown source ${id}`);
  }
  if (!Array.isArray(plan.reservations) || !plan.reservations.length) {
    errors.push(`${plan.id}: reservations module is missing`);
  }
  if (!Array.isArray(plan.budget?.rows) || !plan.budget.rows.length) {
    errors.push(`${plan.id}: budget module is missing`);
  }
  if (!Array.isArray(plan.sourceIds) || !plan.sourceIds.length) {
    errors.push(`${plan.id}: sources module is missing`);
  }
  for (const day of plan.days || []) {
    const stops = day.routeStops || [];
    if (day.weather && (!validCoord(day.weather.lat, -90, 90) || !validCoord(day.weather.lng, -180, 180))) {
      errors.push(`${plan.id}/${day.id}: invalid weather coordinates`);
    }

    for (const stop of stops) {
      if (!validCoord(stop.lat, -90, 90) || !validCoord(stop.lng, -180, 180)) {
        errors.push(`${plan.id}/${day.id}/${stop.id}: invalid coordinates`);
      }
      if (stop.scenic) {
        const refs = stop.scenic.noteRefs || [];
        if (!refs.length && !stop.scenic.noteSearch) {
          warnings.push(`${plan.id}/${day.id}/${stop.id}: scenic Xiaohongshu note or pending search is missing`);
        }
      }
      if (stop.kind === "hotel") {
        if (/(酒店|民宿|客栈|宾馆|旅馆|公寓|度假村)/.test(stop.name || "")) {
          errors.push(`${plan.id}/${day.id}/${stop.id}: named lodging-like label "${stop.name}"`);
        }
        if (/\d+号/.test(`${stop.name || ""} ${stop.detail || ""}`)) {
          errors.push(`${plan.id}/${day.id}/${stop.id}: exact lodging address detected`);
        }
        if (/住宿片区/.test(stop.name || "") && stop.navigable !== false) {
          warnings.push(`${plan.id}/${day.id}/${stop.id}: public lodging area should be non-navigable`);
        }
      }
    }

    const refs = day.mealRefs || [];
    if (refs.length < 3) warnings.push(`${plan.id}/${day.id}: 餐饮候选 ${refs.length} 家，缺少的请注明待核实`);
  }
}

unique(Object.values(meals), "meals");
unique(Object.values(scenicNotes), "scenicNotes");
for (const meal of Object.values(meals)) {
  if (!validCoord(meal.lat, -90, 90) || !validCoord(meal.lng, -180, 180)) {
    errors.push(`meal/${meal.id}: invalid coordinates`);
  }
  if (!meal.researchedAt) warnings.push(`meal/${meal.id}: missing researchedAt`);
}

if (/(?<!\d)1[3-9]\d{9}(?!\d)/.test(source)) errors.push("Public phone-number pattern detected");
if (/(password|secret)\s*[:=]\s*['"][^'"]+/i.test(source)) {
  errors.push("Possible embedded password/secret detected");
}
if (/(xsec_token|share_id|utm_|[?&]ref=)/i.test(source)) {
  warnings.push("Tracking/share-token query parameter detected; review before public release");
}

for (const warning of warnings) console.warn(`WARN: ${warning}`);
for (const error of errors) console.error(`ERROR: ${error}`);
console.log(`${plans.length} plans, ${Object.keys(meals).length} meals, ${Object.keys(scenicNotes).length} scenic notes, ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
