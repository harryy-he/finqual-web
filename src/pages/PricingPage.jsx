import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from "react-helmet-async";
import ContentWrapper from '../components/layout/ContentWrapper';
import FreeTierComparison from '../components/docs/FreeTierComparison';
import { PRICING_TIERS } from '../data/pricingData';

function PricingPage() {
  const formatInsider = (val) => {
    // convert '1m' -> '1 month', '3m' -> '3 months', '12m' -> '12 months'
    if (!val) return '';
    const num = parseInt(val.replace('m', ''), 10);
    return num === 1 ? `${num} month` : `${num} months`;
  };

  return (
    <ContentWrapper>
      <Helmet>
        <title>Finqual API Pricing | Free & Paid Financial Data Plans</title>
        <meta
          name="description"
          content="Finqual API pricing plans. Start with a free tier for financial fundamentals, then scale with higher request limits and premium features as your needs grow."
        />
        <link rel="canonical" href="https://finqual.app/pricing" />

        {/* Optional social metadata */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Finqual" />
        <meta property="og:url" content="https://finqual.app/pricing" />
        <meta property="og:title" content="Finqual API Pricing | Free & Paid Financial Data Plans" />
        <meta
          property="og:description"
          content="View Finqual API pricing. Start free and upgrade as your financial data usage grows."
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Finqual API Pricing | Free & Paid Financial Data Plans" />
        <meta
          name="twitter:description"
          content="View Finqual API pricing. Free tier available for financial fundamentals data."
        />
      </Helmet>

      <div className="max-w-6xl mx-auto text-center space-y-12">
        <h1 className="text-3xl font-semibold text-white">Pricing Plans</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`relative bg-slate-900 border ${
                tier.popular ? 'border-blue-500 shadow-xl' : 'border-slate-800'
              } rounded-2xl p-8 text-left flex flex-col h-full`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Recommended
                </div>
              )}

              <h2 className="text-2xl font-semibold text-white mb-2">{tier.name}</h2>
              <p className="text-3xl font-bold text-blue-400 mb-4">{tier.price === '$0.00/mo' ? 'Forever' : tier.price}</p>
              <div className="border-t border-slate-800 mb-4" />

              <ul className="text-slate-300 space-y-2 mb-6">
                {tier.features.map((f, i) => (
                  <li key={`${tier.name}-${i}`} className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{f}</span>
                  </li>
                ))}
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Past {formatInsider(tier.insiderLimit)} of insider transactions</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>
                    Last {tier.form13fLimit === 1 ? 'quarter' : `${tier.form13fLimit} quarters`} of 13F filings
                  </span>
                </li>
              </ul>

              <Link
                to={`/register?tier=${tier.name.toLowerCase()}`}
                className="mt-auto block w-full text-center px-6 py-3 rounded-md bg-slate-800 hover:bg-slate-700 text-white font-medium transition"
              >
                Get Started
              </Link>
            </div>
          ))}
        </div>

        {/* comparison table */}
        <div className="border-t border-slate-800 my-16" />
        <FreeTierComparison />
      </div>
    </ContentWrapper>
  );
}

export default PricingPage;
