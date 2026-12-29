/**
 * Fixed partner-tool picks for top evergreen guides (not rotating).
 * Copy comes from tools_*.js / referrals.js via guidePartnerDisplay().
 */

export const GUIDE_PARTNER_TOOL_IDS = {
  '/blog/should-catholics-tithe-on-gross-or-net': ['daffy', 'monarch'],
  '/blog/how-to-budget-as-a-catholic-family-with-tithing-first': ['monarch', 'rakuten'],
  '/blog/is-debt-a-sin-for-catholics': ['monarch'],
  '/blog/building-an-emergency-fund-without-neglecting-the-tithe': ['wealthfront', 'monarch'],
  '/blog/is-fire-compatible-with-catholicism': ['monarch', 'wealthfront'],
};

/** Guides that show GuideToolsWeUse instead of the footer’s rotating ReferralCard. */
export const GUIDE_PARTNER_TOOLS_PATHS = Object.keys(GUIDE_PARTNER_TOOL_IDS);

export function normalizeGuidePath(pathname) {
  if (!pathname) return '';
  return pathname.endsWith('/') && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
}

export function getGuidePartnerToolIds(pathname) {
  const path = normalizeGuidePath(pathname);
  return GUIDE_PARTNER_TOOL_IDS[path] || null;
}

export function hasGuidePartnerTools(pathname) {
  return Boolean(getGuidePartnerToolIds(pathname));
}