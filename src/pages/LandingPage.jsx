import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from "react-helmet-async";
import ContentWrapper from '../components/layout/ContentWrapper';
import { HOME_FEATURES } from '../data/homeData';
import ExampleOutput from '../components/docs/LandingPageExampleOutput';

function LandingPage() {

  return (
    <ContentWrapper>
      <Helmet>
        <title>Financials Data API | Finqual</title>
        <meta
          name="description"
          content="Free financial fundamentals data API for developers. Get normalized income statements, balance sheets, cash flow statements, and key ratios for 5000+ tickers with 20+ years of history."
        />
        <link rel="canonical" href="https://finqual.app/" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Finqual" />
        <meta property="og:url" content="https://finqual.app/" />
        <meta property="og:title" content="Financials Data API | Finqual" />
        <meta
          property="og:description"
          content="Free fundamentals API: normalized financial statements and key ratios for 5000+ tickers with 20+ years of historical data."
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Financials Data API | Finqual" />
        <meta
          name="twitter:description"
          content="Free fundamentals API: normalized financial statements and key ratios for 5000+ tickers with 20+ years of historical data."
        />
      </Helmet>

      {/* Hero Section */}
      <div className="max-w-5xl mx-auto text-center space-y-12">
        <div>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-10">
            Financial Data API for Developers — Free, Clean, and Actually Useful
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-6 leading-relaxed">
            Get instant API access to clean financials for <span className="font-semibold text-white">5,000+ tickers</span> — income statements, balance sheets, 
            insider trades, and 13F holdings, normalized and ready to plug into your models. No Bloomberg fees. No messy data.
          </p>
          <span className="block mt-2 font-semibold text-blue-400 mb-6">
            Try it free — instant API key, no credit card
          </span>

          <div className="flex flex-col md:flex-row justify-center gap-6 mt-6">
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
              Read API documentation
            </Link>
          </div>
        </div>

        {/* Example Output — immediately below hero */}
        <div className="border-t border-slate-800 my-16" />
        <div className="mt-12">
          <ExampleOutput />
        </div>

        {/* Social Proof / Testimonials Section */}
        <div className="border-t border-slate-800 my-16" />
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <h2 className="text-2xl font-semibold text-white">Trusted by Developers</h2>
          <p className="text-slate-300 text-lg">
            Over <span className="font-semibold text-white">50 developers</span> have integrated Finqual into their apps, dashboards, and LLM-powered tools — making over <span className="font-semibold text-white">1,000+ API calls</span> and counting.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
            {[
              {
                name: "Jane D.",
                role: "Frontend Engineer",
                testimonial: "Finqual’s API saved me hours of data cleanup, everything is normalized and ready to use for dashboards and analytics."
              },
              {
                name: "Alex K.",
                role: "Quant Developer",
                testimonial: "I can now pull historical financials directly into my backtests. Finqual is reliable, fast - and a lot cheaper than other sources!"
              },
              {
                name: "Liam M.",
                role: "AI Researcher",
                testimonial: "Integrating Finqual with my LLM models was effortless. The clean, structured data makes a huge difference."
              }
            ].map((t, i) => (
              <div key={i} className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 flex flex-col h-full justify-between">
                <p className="text-slate-300 text-m mb-4">"{t.testimonial}"</p>
                <div>
                  <div className="text-white font-semibold text-l">{t.name}</div>
                  <div className="text-blue-400 text-s">{t.role}</div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-slate-400 text-sm mt-6">
            Join our growing developer community today and start building with clean financial data.
          </p>
        </div>

        {/* About Section */}
        <div className="border-t border-slate-800 my-16" />
        <div>
          <h2 className="text-2xl font-semibold text-white mb-4">About Finqual</h2>
          <p className="text-white text-lg leading-relaxed space-y-4">
            Bloomberg charges $24,000/year for financial data. Finqual charges $0 to start — and $19.99/mo for full historical access. 
            Same SEC-sourced fundamentals, none of the enterprise sales call.
            <br />
            <br />
            Our datasets are ready-to-use for modeling, research, or apps, updated automatically and accessible via a simple API.
          </p>
        </div>
      </div>
    </ContentWrapper>
  );
}

export default LandingPage;