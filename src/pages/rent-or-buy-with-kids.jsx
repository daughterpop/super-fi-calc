import React from 'react';
import BlogPostFooter from '../components/BlogPostFooter';

export default function RentOrBuyWithKids() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-12 px-4">
      <div className="max-w-4xl mx-auto prose prose-slate">
        <p className="mb-6">
          <a href="/blog" className="text-blue-700 hover:underline font-medium">← Back to the blog</a>
        </p>

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
          Should We Rent or Buy with Kids?
        </h1>

        <p className="text-xl font-semibold text-gray-800 mb-4">
          Buy if the household expects to stay seven years or longer; rent if the next move is already planned.
        </p>

        <p className="mb-6">
          The typical U.S. homeowner stayed put for 12 years in 2025, according to Redfin. That length is long enough for most purchase costs to be recovered, but a family that already knows it will relocate for school or work in three years is better off renting.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          What changes with the length of the stay
        </h2>
        <p className="mb-6">
          Buying locks in a monthly payment and builds equity, but it also carries closing costs, maintenance, and the risk of a local price drop. Renting keeps the household free to leave and usually has a lower monthly outlay in high-price markets, yet the rent payment never becomes ownership. Redfin’s 2025 median tenure of 12 years means the average buyer does stay long enough for the equity path to matter. A household that is already counting the months until the next parish or the next job does not have that runway.
        </p>
        <p className="mb-6">
          The <a href="/calculators/rent-vs-buy" className="text-blue-700 hover:underline font-medium">rent-versus-buy calculator</a> takes the local rent, the purchase price, the down payment, the mortgage rate, and the expected years of occupancy. I enter the numbers for the specific neighborhood and the years we actually expect to remain; the result shows which path leaves more money after the stay ends.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Stewardship of the house itself
        </h2>
        <p className="mb-6">
          The Catechism treats ownership as stewardship: the holder of any property is a steward of Providence with the task of making it fruitful and communicating its benefits to others, first of all his family (CCC 2404). A house that will be occupied for a decade can be that instrument. A house that must be sold in three years is more often a transaction cost than a place of formation. The same paragraph that affirms private property also keeps the universal destination of goods in view; the decision is whether this particular roof will serve the people who live under it or merely move money from one column to another.
        </p>
        <p className="mb-6">
          Say a family of six is offered a $420,000 house at 6.5 percent with 10 percent down, while comparable rent in the same school district is $2,800 a month. The calculator will show the crossover point once the expected stay and the local price growth are entered. If the stay is short, the rent path usually preserves more surplus for the tithe and the emergency fund. If the stay is long, the ownership path can leave both equity and a stable payment.
        </p>

        <p className="text-lg font-medium text-gray-800 mt-10">
          The house is either the place the children will remember or a cost that must be recovered before the next move; the years decide which one it is.
        </p>

        <BlogPostFooter />
      </div>
    </div>
  );
}
