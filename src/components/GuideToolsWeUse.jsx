import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { goPath, GO_LINKS } from '../data/goLinks';
import { guidePartnerDisplay } from '../lib/guidePartnerDisplay';

/**
 * Small, honest partner-tool strip for evergreen guides (fixed picks per guide).
 */
export default function GuideToolsWeUse({ partnerIds, className = '' }) {
  if (!partnerIds?.length) return null;

  const cards = partnerIds
    .map((id) => guidePartnerDisplay(id))
    .filter((c) => c && GO_LINKS[c.id]);

  if (cards.length === 0) return null;

  return (
    <section
      className={`not-prose mt-10 pt-8 border-t border-gray-200 ${className}`}
      aria-labelledby="guide-tools-we-use-heading"
    >
      <h2 id="guide-tools-we-use-heading" className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
        Tools we actually use
      </h2>
      <p className="text-sm text-gray-600 leading-relaxed mb-5">
        Some links below are affiliate referrals. If you sign up through them, you may get an offer from the provider and
        Via Fidelitatis may earn a commission at no extra cost to you. We only list tools that fit this guide’s topic.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        {cards.map((card) => (
          <div
            key={card.id}
            className="rounded-xl border border-gray-100 bg-white p-4 sm:p-5 flex flex-col gap-3"
          >
            <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-700">{card.eyebrow}</p>
            <p className="text-sm font-semibold text-gray-900 leading-snug">{card.name}</p>
            <p className="text-sm text-gray-600 leading-relaxed flex-1">{card.sentence}</p>
            <a
              href={goPath(card.id)}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl transition-colors w-full sm:w-auto"
            >
              {card.cta}
              <ExternalLink size={15} aria-hidden />
            </a>
          </div>
        ))}
      </div>
      <p className="text-sm text-gray-500">
        <Link to="/tools" className="text-emerald-700 font-medium hover:underline">
          Browse all stewardship tools
        </Link>
      </p>
    </section>
  );
}