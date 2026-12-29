import React from 'react';
import BlogPostFooter from '../components/BlogPostFooter';
import GuideToolsWeUse from '../components/GuideToolsWeUse';

export default function ShouldCatholicsTitheOnGrossOrNet() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-12 px-4">
      <div className="max-w-4xl mx-auto prose prose-slate">
        <p className="mb-6">
          <a href="/blog" className="text-blue-700 hover:underline font-medium">← Back to the blog</a>
        </p>

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
          Should Catholics Tithe on Gross or Net?
        </h1>

        <p className="text-xl font-semibold text-gray-800 mb-4">
          Neither. The Church requires support according to ability, not a fixed base.
        </p>

        <p className="mb-6">
          Catholics are obliged to assist the Church with what is necessary for worship, apostolate, charity, and the support of ministers (CCC 2043). No document sets 10% or chooses gross income over take-home pay. Households that use a percentage as a rule of thumb still choose the base themselves.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Gross income versus the paycheck that arrives
        </h2>
        <p className="mb-6">
          Gross is every dollar earned before taxes, retirement contributions, or insurance. Net is what lands in the account after those withholdings. A household that tithes 10% of gross on a $90,000 salary gives $9,000. The same household tithing 10% of net after $18,000 in taxes and $6,000 in retirement contributions gives $6,600. The difference is $2,400 a year.
        </p>
        <p className="mb-6">
          I have run both. Gross keeps the number honest when bonuses or side work appear, but it can crowd out the <a href="/blog/building-an-emergency-fund-without-neglecting-the-tithe" className="text-blue-700 hover:underline font-medium">emergency fund</a> or the <a href="/blog/extra-100-a-month-on-a-mortgage" className="text-blue-700 hover:underline font-medium">next mortgage payment</a> when the tax bill is high. Net tracks the cash that is actually available. Either can satisfy the duty in CCC 2043 if the gift is real and the household can still meet its obligations.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          What I put on the surplus calculator
        </h2>
        <p className="mb-6">
          The practical test is whether the chosen base leaves margin after the gift. Our <a href="/blog/how-to-budget-as-a-catholic-family-with-tithing-first" className="text-blue-700 hover:underline font-medium">guide to budgeting with the tithe first</a> walks through the order. The <a href="/calculators/tithing-surplus" className="text-blue-700 hover:underline font-medium">tithing and surplus calculator</a> then shows what remains once the gift is set. I enter the gross figure, subtract the actual taxes and benefits I see on the paystub, and decide whether the resulting gift still feels like support according to ability or like a strain that will be skipped next month.
        </p>
        <p className="mb-6">
          The number that survives the month is the one that counts. A smaller gift from net that is paid every payday is better stewardship than a larger number from gross that is revised downward when the car needs tires.
        </p>
        <p className="mb-6">
          If it helps to see the gift beside the rest of the month, some households track the budget in{' '}
          <a href="/go/monarch" rel="sponsored nofollow noopener" className="text-blue-700 hover:underline font-medium">Monarch</a>
          {' '}or set giving aside through{' '}
          <a href="/go/daffy" rel="sponsored nofollow noopener" className="text-blue-700 hover:underline font-medium">Daffy</a>
          . Those are referral links; the worksheet below is the simpler first step.
        </p>

        <div className="not-prose my-8 rounded-2xl border border-emerald-200 bg-white p-5 sm:p-6">
          <p className="text-base font-semibold text-gray-900 mb-2">Put the tithe first in your budget.</p>
          <p className="text-sm text-gray-700 mb-3">
            Get the free Tithe-First Budget Worksheet: a one-page plan that gives first.
          </p>
          <a href="#worksheet" className="text-emerald-700 font-semibold hover:underline">
            Get the worksheet →
          </a>
        </div>

        <p className="text-lg font-medium text-gray-800 mt-10">
          Ability is measured by what remains after the gift, not by the line on the paystub you started from.
        </p>

        <GuideToolsWeUse partnerIds={['daffy', 'monarch']} />

        <BlogPostFooter />
      </div>
    </div>
  );
}
