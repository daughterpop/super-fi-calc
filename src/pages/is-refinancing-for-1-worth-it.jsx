import React from 'react';
import BlogPostFooter from '../components/BlogPostFooter';

export default function IsRefinancingFor1WorthIt() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-12 px-4">
      <div className="max-w-4xl mx-auto prose prose-slate">
        <p className="mb-6">
          <a href="/blog" className="text-blue-700 hover:underline font-medium">← Back to the blog</a>
        </p>

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
          Is Refinancing for 1% Worth It?
        </h1>

        <p className="text-xl font-semibold text-gray-800 mb-4">
          Only if the monthly savings cover the closing costs before you sell or refinance again.
        </p>

        <p className="mb-6">
          On a $300,000 balance dropping from 7 percent to 6 percent, the break-even is about 11 months at LodeStar’s 2025 average of $2,207.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          The payment difference on that balance
        </h2>
        <p className="mb-6">
          A $300,000 loan at 7 percent for 30 years costs roughly $1,996 a month in principal and interest. The same balance at 6 percent costs about $1,799. The difference is $197. LodeStar Software Solutions reported a national average of $2,207 in total closing costs for refinance transactions closed in 2025. Dividing $2,207 by $197 gives a little over 11 months. Stay past that point and the lower payment has repaid the fees; leave earlier and the fees are a net cost.
        </p>
        <p className="mb-6">
          The <a href="/calculators/refinance-break-even" className="text-blue-700 hover:underline font-medium">refinance break-even calculator</a> takes the current rate, the offered rate, the balance, and the quoted closing costs so the household can see the month count before any application is signed. I enter the two rates and the fee total; the result is the number of months that must still remain on the stay in the house.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Low costs versus the 3 percent rule of thumb
        </h2>
        <p className="mb-6">
          Freddie Mac and many lenders cite a range of 2 to 5 percent of the loan for all-in refinance costs. At 3 percent of $300,000 the figure is $9,000. The same $197 monthly savings then requires about 46 months to recover. A household that expects to move in three years clears the LodeStar average but fails the higher estimate. The two options are not abstract; they are the difference between a state without transfer taxes and one that charges them, or between a lender credit and full cash at the table.
        </p>
        <p className="mb-6">
          Prudence disposes practical reason to discern the true good and to choose the right means of achieving it (CCC 1806). Counting the actual closing costs against the actual months of remaining occupancy is that discernment applied to the rate drop. The Catechism does not set a percentage threshold for when a refinance becomes obligatory; it requires the household to know the cost of the means it chooses.
        </p>

        <p className="mb-6">
          The surplus that remains after the tithe can still choose the lower rate when the arithmetic holds, or leave the current loan alone when the horizon is shorter than the recovery.
        </p>

        <BlogPostFooter />
      </div>
    </div>
  );
}
