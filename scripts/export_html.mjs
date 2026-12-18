#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const site = process.argv[2];
if (!site) throw new Error('Usage: node scripts/export_html.mjs <site-directory>');
const read = name => readFileSync(join(site, name), 'utf8');

// Keep Leaflet online. Never read the local map credentials into the export.
const template = read('index.html')
  .replace(/<link rel="preconnect" href="https:\/\/webapi\.amap\.com" crossorigin>\s*/, '')
  .replace(/<script src="config\.local\.js"><\/script>\s*<script src="\/__trip_map_config\.js"><\/script>\s*<script>[\s\S]*?<\/script>\s*/, '');
if (/config\.local\.js|__trip_map_config\.js|loadAmap/.test(template)) {
  throw new Error('Check the map configuration block in index.html before exporting.');
}

const html = template
  .replace(/<link rel="stylesheet" href="styles\.css[^"]*">/, () =>
    '<style>\n' + read('styles.css').replace(/<\/(style)/gi, '<\\/$1') + '\n</style>')
  .replace(/<script defer src="(plans\.js|app\.js)[^"]*"><\/script>/g, (_, file) =>
    '<script>\n' + read(file).replace(/<\/(script)/gi, '<\\/$1') + '\n</script>');

const output = join(site, 'guide.html');
writeFileSync(output, html);
console.log(output);
console.log('分享前请人工检查行程和个人信息。地图和天气仍需联网。');
