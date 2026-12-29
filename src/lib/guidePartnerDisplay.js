import { REFERRALS } from '../data/referrals';
import { tools } from '../data/tools';

const toolsById = new Map(tools.map((t) => [t.id, t]));

/**
 * One card row for GuideToolsWeUse: category eyebrow, name, one sentence, CTA.
 * Reuses catalog copy only — no new marketing claims.
 */
export function guidePartnerDisplay(id) {
  const tool = toolsById.get(id);
  const referral = REFERRALS.find((r) => r.id === id);

  if (!tool && !referral) return null;

  const name = tool?.name || id;
  const eyebrow = tool?.category || referral?.cardEyebrow || 'Tool';
  const sentence = tool?.description || referral?.cardBody || '';
  const cta = tool?.cta || referral?.cardCta || `See ${name}`;

  return { id, name, eyebrow, sentence, cta };
}