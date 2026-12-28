import React from 'react';
import BlogPostFooter from '../components/BlogPostFooter';

export default function TrueCostOfOwningAMinivan() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-12 px-4">
      <div className="max-w-4xl mx-auto prose prose-slate">
        <p className="mb-6">
          <a href="/blog" className="text-blue-700 hover:underline font-medium">← Back to the blog</a>
        </p>

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
          What Is the True Cost of Owning a Minivan?
        </h1>

        <p className="text-xl font-semibold text-gray-800 mb-4">
          It is the sticker price plus five years of depreciation, fuel, insurance, maintenance, and financing.
        </p>

        <p className="mb-6">
          On a 2025 Honda Odyssey EX-L, Edmunds lists that five-year total at $47,695. The monthly payment is only one line on the page.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Depreciation takes the largest share
        </h2>
        <p className="mb-6">
          AAA’s 2026 Your Driving Costs study put the average annual cost of owning and operating a new vehicle at $12,863, or about $1,072 a month, over five years and 75,000 miles. Depreciation alone accounted for $4,422 of that yearly figure. The window sticker on an Odyssey starts higher than the study’s sales-weighted average of $39,376, so the drop in resale value is larger still. Fuel, insurance, and maintenance arrive on top of the loan payment; they do not replace it.
        </p>
        <p className="mb-6">
          The <a href="/calculators/vehicle-tco" className="text-blue-700 hover:underline font-medium">vehicle total-cost calculator</a> lines up the purchase price, the expected years of ownership, the annual miles, and the fuel price so a household can see the same stack before the signature. I enter the Odyssey’s cash price, the five-year horizon, and the combined MPG; the result is the number that has to clear the surplus after the <a href="/blog/should-catholics-tithe-on-gross-or-net" className="text-blue-700 hover:underline font-medium">tithe</a> and the <a href="/blog/building-an-emergency-fund-without-neglecting-the-tithe" className="text-blue-700 hover:underline font-medium">emergency fund</a>.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          What the Odyssey numbers actually contain
        </h2>
        <p className="mb-6">
          Edmunds breaks the $47,695 into depreciation of roughly $15,426, fuel near $15,027, financing of $7,639, insurance of $4,709, maintenance of $3,807, and smaller amounts for repairs and taxes. Those figures assume 15,000 miles a year and a 60-month loan with a modest down payment. A household that drives less, or that already owns a paid-off van, subtracts the financing line and slows the depreciation clock. The calculator makes that subtraction visible instead of leaving it as a feeling that “the payment is only $600.”
        </p>
        <p className="mb-6">
          The Catechism treats material goods as means for the vocation of the family, not as ends in themselves (CCC 2402). A minivan that seats eight for Sunday Mass and the school run is a legitimate good. The legitimate good still carries the full cost the ledger records. Counting that cost first is what keeps the next surplus free for the parish or the next unexpected repair rather than already spoken for by a payment the household never fully priced.
        </p>

        <p className="mb-6">
          The seats that carry the children to Mass still cost whatever the complete ledger says they cost.
        </p>

        <BlogPostFooter />
      </div>
    </div>
  );
}
