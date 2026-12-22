#!/usr/bin/env node
/**
 * Writes static 200 HTML redirect pages for every /go/<slug> in GO_LINKS.
 *
 * Vercel Web Analytics counts in the browser, so a 302 never records a
 * pageview. Each page loads /_vercel/insights/script.js, then navigates
 * to the partner URL. Unknown /go/* paths are not generated and 404.
 *
 * Runs after prerender (see package.json "build").
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

const { GO_LINKS } = await import(pathToFileURL(join(root, 'src/data/goLinks.js')).href);

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** JSON for an inline <script>, safe against </script> breakouts. */
function jsonForScript(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

function redirectPage(name, destination) {
  const safeName = escapeHtml(name);
  const safeDest = escapeHtml(destination);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<noscript><meta http-equiv="refresh" content="0;url=${safeDest}"></noscript>
<title>Continuing to ${safeName} · Via Fidelitatis</title>
<script defer src="/_vercel/insights/script.js"></script>
<style>
  body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#f8fafc;color:#0f172a;font-family:system-ui,-apple-system,sans-serif;text-align:center}
  main{padding:2rem 1.25rem;max-width:28rem}
  p{line-height:1.6}
  .brand{font-weight:700;color:#047857;margin-bottom:1rem}
  .muted{color:#64748b;font-size:.9rem}
  a{color:#047857;font-weight:600}
</style>
</head>
<body>
<main>
  <p class="brand">Via Fidelitatis</p>
  <p>Taking you to ${safeName}&hellip;</p>
  <p class="muted">If nothing happens, <a id="continue" href="${safeDest}" rel="sponsored nofollow noopener">Continue to ${safeName}</a>.</p>
  <p class="muted">Affiliate referral link.</p>
</main>
<script>
(function () {
  var dest = ${jsonForScript(destination)};
  var done = false;
  function go() {
    if (done) return;
    done = true;
    window.location.replace(dest);
  }
  var s = document.querySelector('script[src*="/_vercel/insights/script.js"]');
  // Leave once the analytics script has run (keepalive pageview), with a
  // short grace period; never wait more than 1.5 s if analytics is blocked.
  if (s) {
    s.addEventListener("load", function () { setTimeout(go, 300); });
    s.addEventListener("error", go);
  } else {
    setTimeout(go, 300);
  }
  setTimeout(go, 1500);
})();
</script>
</body>
</html>
`;
}

const slugs = Object.keys(GO_LINKS);
if (slugs.length === 0) {
  throw new Error('build-go-pages: GO_LINKS is empty');
}

let written = 0;
for (const slug of slugs) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error('build-go-pages: refusing slug ' + slug);
  }
  const entry = GO_LINKS[slug];
  if (!entry?.href || !entry?.name) {
    throw new Error('build-go-pages: incomplete GO_LINKS entry for ' + slug);
  }
  const html = redirectPage(entry.name, entry.href);
  const dir = join(dist, 'go', slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
  writeFileSync(join(dist, 'go', slug + '.html'), html);
  written += 1;
}

console.log(`build-go-pages: wrote ${written} tracked redirect(s) under dist/go/`);
