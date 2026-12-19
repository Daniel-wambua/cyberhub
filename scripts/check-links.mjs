#!/usr/bin/env node
// Validates src/data/resources.json and checks every resource URL.
// Usage: node scripts/check-links.mjs [--no-http]
import { readFile, writeFile } from 'node:fs/promises';

const dataURL = new URL('../src/data/resources.json', import.meta.url);
const healthURL = new URL('../src/data/link-health.json', import.meta.url);
const resources = JSON.parse(await readFile(dataURL, 'utf8'));

const key = (url) => url.trim().toLowerCase()
  .replace(/^https?:\/\//, '').replace(/^www\./, '')
  .replace(/[?#].*$/, '').replace(/\/$/, '');

const schemaErrors = [];
const ids = new Set();
const slugs = new Set();
const urls = new Map();
for (const [i, r] of resources.entries()) {
  const at = `resource ${i + 1} (${r.title || 'untitled'})`;
  for (const field of ['id', 'slug', 'title', 'url', 'description', 'category', 'favicon']) {
    if (r[field] === undefined || r[field] === null || String(r[field]).trim() === '') {
      schemaErrors.push(`${at}: missing ${field}`);
    }
  }
  try {
    const u = new URL(r.url);
    if (!['http:', 'https:'].includes(u.protocol)) schemaErrors.push(`${at}: unsupported URL ${r.url}`);
  } catch { schemaErrors.push(`${at}: invalid URL ${r.url}`); }
  if (ids.has(r.id)) schemaErrors.push(`${at}: duplicate id ${r.id}`);
  ids.add(r.id);
  if (slugs.has(r.slug)) schemaErrors.push(`${at}: duplicate slug ${r.slug}`);
  slugs.add(r.slug);
  const k = key(r.url);
  if (urls.has(k)) schemaErrors.push(`${at}: duplicate URL ${r.url} (also ${urls.get(k)})`);
  urls.set(k, at);
}

if (schemaErrors.length) {
  console.error(`Schema errors (${schemaErrors.length}):`);
  for (const e of schemaErrors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`Schema OK: ${resources.length} resources, ${new Set(resources.map(r => r.category)).size} categories.`);

if (process.argv.includes('--no-http')) process.exit(0);

const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0 Safari/537.36';
const uniqueUrls = [...new Set(resources.map(r => r.url))];
const failures = [];
const blocked = [];
let checked = 0;
const hostState = new Map();

const DEAD_CODES = new Set([
  'ENOTFOUND', 'EAI_AGAIN', 'ECONNREFUSED', 'ENETUNREACH', 'EHOSTUNREACH',
  'UND_ERR_CONNECT_TIMEOUT', 'UND_ERR_HEADERS_TIMEOUT', 'UND_ERR_BODY_TIMEOUT',
  'CERT_HAS_EXPIRED', 'DEPTH_ZERO_SELF_SIGNED_CERT', 'UNABLE_TO_VERIFY_LEAF_SIGNATURE',
  'ERR_TLS_CERT_ALTNAME_INVALID',
]);

function withHost(host, task) {
  const state = hostState.get(host) || { active: 0, queue: [] };
  hostState.set(host, state);
  return new Promise((resolve, reject) => {
    const run = () => {
      state.active++;
      task().then(resolve, reject).finally(() => {
        state.active--;
        const next = state.queue.shift();
        if (next) next();
      });
    };
    if (state.active < 3) run();
    else state.queue.push(run);
  });
}

async function check(url) {
  const host = new URL(url).hostname;
  await withHost(host, async () => {
    let lastError;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await fetch(url, {
          redirect: 'follow',
          headers: { 'User-Agent': UA, Accept: 'text/html,application/xhtml+xml,*/*;q=0.8' },
          signal: AbortSignal.timeout(15000),
        });
        await res.body?.cancel();
        if ([403, 429, 464].includes(res.status)) blocked.push([res.status, url]);
        else if (res.status >= 400) failures.push([res.status, url]);
        return;
      } catch (err) {
        lastError = err;
        if (attempt === 0) await new Promise(resolve => setTimeout(resolve, 1000));
      }
    }
    const code = lastError?.cause?.code || lastError?.name || 'ERR';
    if (DEAD_CODES.has(code)) failures.push([code, url]);
    else blocked.push([code, url]);
  });
  checked++;
  if (checked % 50 === 0) console.error(`  checked ${checked}/${uniqueUrls.length}`);
}

const queue = [...uniqueUrls];
await Promise.all(Array.from({ length: 20 }, async () => {
  for (let url = queue.shift(); url; url = queue.shift()) await check(url);
}));

if (blocked.length) {
  console.warn(`Bot-protected but reachable (${blocked.length}):`);
  for (const [status, url] of blocked) console.warn(`  ${status} ${url}`);
}

const report = {
  lastChecked: new Date().toISOString(),
  total: uniqueUrls.length,
  reachable: uniqueUrls.length - failures.length,
  blocked: blocked.map(([status, url]) => ({ status, url })),
  failures: failures.map(([status, url]) => ({ status, url })),
};
await writeFile(healthURL, JSON.stringify(report, null, 2) + '\n');
console.log(`Link health written to src/data/link-health.json`);

if (failures.length) {
  console.warn(`Dead links (${failures.length}):`);
  for (const [status, url] of failures) console.warn(`  ${status} ${url}`);
  console.log(`Reported ${failures.length} dead link(s) in src/data/link-health.json.`);
} else {
  console.log(`Links OK: ${uniqueUrls.length}/${uniqueUrls.length} reachable.`);
}
