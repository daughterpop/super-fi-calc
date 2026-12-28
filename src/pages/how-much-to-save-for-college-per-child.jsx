import React from 'react';
import BlogPostFooter from '../components/BlogPostFooter';

export default function HowMuchToSaveForCollegePerChild() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-12 px-4">
      <div className="max-w-4xl mx-auto prose prose-slate">
        <p className="mb-6">
          <a href="/blog" className="text-blue-700 hover:underline font-medium">← Back to the blog</a>
        </p>

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
          How Much to Save for College per Child?
        </h1>

        <p className="text-xl font-semibold text-gray-800 mb-4">
          Enough to cover roughly one-third of a public four-year degree, scaled to the child’s current age.
        </p>

        <p className="mb-6">
          The rest is expected to come from current income, grants, and the student’s own work once college starts. No Church document sets a required college-savings percentage; the duty is ordinary prudence in providing for the household’s future needs (CCC 2404, 2410).
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Start with today’s published cost
        </h2>
        <p className="mb-6">
          The College Board’s Trends in College Pricing reports the average published in-state tuition and fees at public four-year institutions at $11,950 for 2025–26, with total cost of attendance (including room, board, and books) closer to $28,000–$30,000. Four years at that total is roughly $120,000 in today’s dollars. One-third of that figure is $40,000. That $40,000 is the target I use as a working number for a public university; private schools cost more and scholarships vary.
        </p>
        <p className="mb-6">
          Say a family of six has a child who is currently two years old. Sixteen years remain until freshman year. If the $40,000 target is left to grow at a modest 6% real return inside a 529 plan, the present value needed today is about $15,700. Spreading monthly contributions over those 16 years instead requires roughly $125 a month. The same child at age ten has only eight years left; the monthly amount rises to about $340 because compound growth has less time to work.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Run the child’s actual age
        </h2>
        <p className="mb-6">
          The <a href="/calculators/college-529" className="text-blue-700 hover:underline font-medium">college 529 calculator</a> takes the target amount, the child’s current age, and an assumed return and shows the monthly deposit required. I enter $40,000 as the goal, set the age, and leave the return at 6%. The number that appears is the one I schedule as an automatic transfer. If the household cannot meet that figure after the <a href="/blog/should-catholics-tithe-on-gross-or-net" className="text-blue-700 hover:underline font-medium">tithe</a> and the <a href="/blog/building-an-emergency-fund-without-neglecting-the-tithe" className="text-blue-700 hover:underline font-medium">emergency fund</a>, the target is lowered rather than the other obligations. A smaller consistent deposit still grows; an unsustainable one is skipped after a few months.
        </p>
        <p className="mb-6">
          529 contributions themselves are not deductible on the federal return, but qualified withdrawals are tax-free. Many states offer a deduction or credit for contributions made to their own plan. The annual gift-tax exclusion lets each parent give $19,000 per child in 2026 without filing a return; five-year superfunding is also available if a large lump sum appears.
        </p>

        <p className="text-lg font-medium text-gray-800 mt-10">
          The monthly number is set by the years that remain, not by a fixed percentage of income.
        </p>

        <BlogPostFooter />
      </div>
    </div>
  );
}
