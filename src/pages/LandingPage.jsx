import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from "react-helmet-async";
import ContentWrapper from '../components/layout/ContentWrapper';
import { HOME_FEATURES } from '../data/homeData';
import { DOCS_ENDPOINTS } from '../data/docsData';

function LandingPage() {

  const incomeStatementEndpoint = DOCS_ENDPOINTS.find(
    (e) => e.path === '/income-statement'
  );

  return (
    <ContentWrapper>
      <Helmet>
        <title>Free Financial Fundamentals Data API | Finqual</title>
        <meta
          name="description"
          content="Free financial fundamentals data API for developers. Get normalized income statements, balance sheets, cash flow statements, and key ratios for 5000+ tickers with 20+ years of history."
        />
        <link rel="canonical" href="https://finqual.app/" />

        {/* Optional but helpful */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Finqual" />
        <meta property="og:url" content="https://finqual.app/" />
        <meta property="og:title" content="Free Financial Fundamentals Data API | Finqual" />
        <meta
          property="og:description"
          content="Free fundamentals API: normalized financial statements and key ratios for 5000+ tickers with 20+ years of historical data."
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Free Financial Fundamentals Data API | Finqual" />
        <meta
          name="twitter:description"
          content="Free fundamentals API: normalized financial statements and key ratios for 5000+ tickers with 20+ years of historical data."
        />
      </Helmet>
      <div className="max-w-5xl mx-auto text-center space-y-12">
        <div>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6">Finqual</h1>
          <p className="text-lg md:text-xl text-white mb-8">
            Clean, normalized financials and ratios for 5,000+ tickers with over 20 years of annual and
            quarterly reports sourced directly from SEC filings — paired with structured insider transactions
            and SEC 13F institutional holdings so you can combine fundamentals with executive and
            institutional activity for better-informed decisions.
            <span className="block mt-3 font-semibold">Try it free — instant API key, no credit card.</span>
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <Link
              to="/register?tier=free"
              className="bg-blue-500 text-white px-7 py-3 rounded-md font-medium hover:bg-blue-600 transition"
            >
              Get a free API key
            </Link>
            <Link
              to="/docs"
              className="bg-slate-900 border border-slate-800 text-white px-7 py-3 rounded-md font-medium hover:bg-slate-800 transition"
            >
              Read API Documentation
            </Link>
          </div>
        </div>

        <div className="border-t border-slate-800 my-16" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-left">
          {HOME_FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col items-start"
            >
              {feature.icon}
              <h3 className="text-lg font-semibold text-white mb-1">{feature.title}</h3>
              <h4 className="text-blue-400 font-semibold mb-2">{feature.subtitle}</h4>
              <p className="text-slate-300 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
        
        <div className="border-t border-slate-800 my-16" />

        {/* Example API Response – Income Statement */}
        {incomeStatementEndpoint && (
          <div className="text-left bg-slate-900 border border-slate-800 rounded-2xl p-8">
            <div className="max-w-3xl mb-8">
              <h2 className="text-2xl font-semibold text-white">Example API Response</h2>
              <p className="text-slate-300 text-lg mt-3">
                Annual <span className="font-semibold text-white">income statement</span> data for{' '}
                <span className="font-mono text-white">AAPL</span>, returned in a clean, normalized structure designed for
                analysis and modeling.
              </p>
            </div>

            <pre className="overflow-x-auto text-sm text-slate-200 bg-slate-950 border border-slate-800 rounded-xl p-5">
        {incomeStatementEndpoint.exampleOutput}
            </pre>

            {/* Feature-style highlights */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 flex flex-col items-start">
                <svg
                  className="w-10 h-10 text-blue-400 mb-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16" />
                </svg>

                <h3 className="text-lg font-semibold text-white mb-1">Consistent Fields</h3>
                <h4 className="text-blue-400 font-semibold mb-2">Standardized Schema</h4>
                <p className="text-slate-300 text-sm">
                  Field names and structure remain consistent across all companies and years,
                  making cross-company comparisons trivial.
                </p>
              </div>

              <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 flex flex-col items-start">
                <svg
                  className="w-10 h-10 text-blue-400 mb-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {/* Line chart icon */}
                  <path
                    strokeWidth="1.5"
                    d="M4 17l5-5 4 4 7-7M4 4v16h16"
                  />
                </svg>

                <h3 className="text-lg font-semibold text-white mb-1">Time-Series Ready</h3>
                <h4 className="text-blue-400 font-semibold mb-2">Year-Keyed Financials</h4>
                <p className="text-slate-300 text-sm">
                  Financials are keyed by fiscal year, making them easy to plug directly into
                  backtests, charts, and quantitative models.
                </p>
              </div>

              <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 flex flex-col items-start">
                <svg
                  className="w-10 h-10 text-blue-400 mb-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeWidth="1.5" d="M12 3v18m9-9H3" />
                </svg>

                <h3 className="text-lg font-semibold text-white mb-1">Analysis-Ready</h3>
                <h4 className="text-blue-400 font-semibold mb-2">Clean & Normalized</h4>
                <p className="text-slate-300 text-sm">
                  No messy labels or inconsistent line items — just clean numerical data
                  ready for research and production use.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                to="/docs"
                className="inline-flex items-center justify-center bg-slate-900 border border-slate-700 text-white px-6 py-3 rounded-md font-medium hover:bg-slate-700 transition"
              >
                View request examples
              </Link>

              <Link
                to="/register?tier=free"
                className="inline-flex items-center justify-center bg-blue-500 text-white px-6 py-3 rounded-md font-medium hover:bg-blue-600 transition"
              >
                Get a free API key to try
              </Link>
            </div>
          </div>
        )}

        <div className="border-t border-slate-800 my-16" />

        <div>
          <h2 className="text-2xl font-semibold text-white mb-4">About Finqual</h2>
          <p className="text-white text-lg leading-relaxed">
            Our mission at <span className="font-semibold">Finqual</span> is to democratize access to fundamental financial data.
            Our aim is to provide high-quality, reliable financial statements and key ratios to developers, analysts, and researchers — without
            charging the exorbitant fees typical of traditional providers like Bloomberg and other premium APIs. We believe
            everyone should have the tools to build data-driven financial applications and make informed investment decisions.

            <br />
            <br />

            Our datasets are generated through an internally developed data processing pipeline that parses and normalizes public
            SEC filings into consistent, historically comparable financials. This pipeline is maintained by our team and used
            exclusively to produce the proprietary datasets delivered through our API.

            <br />
            <br />

            If you have any questions or wish to join the project, please email <span className="font-medium">finqual.app@gmail.com</span>.
          </p>
        </div>
      </div>
    </ContentWrapper>
  );
}

export default LandingPage;
