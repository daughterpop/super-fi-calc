/**
 * Internal /go/<slug> redirect map for already-live referral URLs.
 *
 * Destinations are read from referrals.js, tools_*.js, and tanBooks.js so
 * referral codes stay in one place. Components link to goPath(id); the
 * static HTML pages generated at build time then send the visitor on to
 * the partner URL after Vercel Web Analytics can count the pageview.
 *
 * Imports use .js extensions so Node can load this module from
 * scripts/build-go-pages.mjs (Vite resolves either form).
 */
import { REFERRALS } from './referrals.js';
import { tools_investing } from './tools_investing.js';
import { tools_banking } from './tools_banking.js';
import { tools_shopping } from './tools_shopping.js';
import { tools_other } from './tools_other.js';
import { TAN_HOME_URL } from './tanBooks.js';

const TOOLS = [...tools_investing, ...tools_banking, ...tools_shopping, ...tools_other];

const SECONDARY_SLUGS = {
  kalshi: 'kalshi-perps',
  coinbase: 'coinbase-advanced',
  gemini: 'gemini-cc',
  venmo: 'venmo-debit-card',
};

function titleFromId(id) {
  return String(id)
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

/** Bare homepages with no referral path or query (Kudos) are not tracked. */
export function hasReferralMarker(href) {
  if (!href || typeof href !== 'string') return false;
  try {
    const url = new URL(href);
    const path = url.pathname.replace(/\/+$/, '');
    return Boolean(path) || Boolean(url.search);
  } catch {
    return false;
  }
}

function normalizeHref(href) {
  if (!href || typeof href !== 'string') return '';
  try {
    const url = new URL(href);
    if (url.pathname.length > 1) url.pathname = url.pathname.replace(/\/+$/, '');
    return url.toString();
  } catch {
    return href;
  }
}

const toolsByHref = new Map();
for (const tool of TOOLS) {
  if (tool.href) toolsByHref.set(normalizeHref(tool.href), tool);
  if (tool.secondaryHref) toolsByHref.set(normalizeHref(tool.secondaryHref), tool);
}

function nameForHref(href, fallback) {
  const tool = toolsByHref.get(normalizeHref(href));
  if (tool?.name) return tool.name;
  return fallback;
}

function buildGoLinks() {
  const links = {};
  const hrefToSlug = new Map();

  const add = (slug, name, href) => {
    if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return;
    if (!href || !hasReferralMarker(href)) return;
    const key = normalizeHref(href);
    if (links[slug] || hrefToSlug.has(key) || hrefToSlug.has(href)) return;
    links[slug] = { name: name || titleFromId(slug), href };
    hrefToSlug.set(key, slug);
    hrefToSlug.set(href, slug);
  };

  for (const referral of REFERRALS) {
    add(referral.id, nameForHref(referral.href, titleFromId(referral.id)), referral.href);
  }

  for (const tool of TOOLS) {
    add(tool.id, tool.name, tool.href);
    if (tool.secondaryHref) {
      const secondarySlug = SECONDARY_SLUGS[tool.id] || `${tool.id}-secondary`;
      add(secondarySlug, tool.secondaryCta || tool.name, tool.secondaryHref);
    }
  }

  add('tan-books', 'TAN Books', TAN_HOME_URL);

  return { links, hrefToSlug };
}

const built = buildGoLinks();

export const GO_LINKS = built.links;

export function goPath(id) {
  return `/go/${id}`;
}

export function goSlugForHref(href) {
  if (!href) return null;
  return built.hrefToSlug.get(href) || built.hrefToSlug.get(normalizeHref(href)) || null;
}

/** /go/<slug> when the URL is a known referral; otherwise the original href. */
export function goHrefFor(href) {
  const slug = goSlugForHref(href);
  return slug ? goPath(slug) : href;
}
