import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { Helmet } from "react-helmet-async";
import { Analytics } from '@vercel/analytics/react';
import CookieConsent from "./CookieConsent";
import ScrollToTop from "./ScrollToTop";
import GoogleSheetsPage from './GoogleSheets';
import DocsDropdown from './DocsDropdown';

// ---------- Shared data & helpers ----------
const toId = (path) => path.replace(/^\//, '');

const HOME_FEATURES = [
  {
    title: 'Coverage',
    subtitle: 'Thousands of Tickers',
    description: 'Public companies across major US exchanges with standardized financials.',
    icon: (
      <svg className="w-10 h-10 text-blue-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeWidth="1.5" d="M3 16h4v4H3v-4zm6-8h4v12h-4V8zm6-4h4v16h-4V4z" />
      </svg>
    )
  },
  {
    title: 'History',
    subtitle: '20+ Years of Data',
    description: 'Normalised and consistent long-term historical data coverage for backtesting, research, and analysis.',
    icon: (
      <svg className="w-10 h-10 text-blue-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeWidth="2" d="M3 17l6-6 4 4 8-8" />
      </svg>
    )
  },
  {
    title: 'Frequency',
    subtitle: 'Annual & Quarterly',
    description: 'Access both annual and quarterly financial statements and ratios.',
    icon: (
      <svg className="w-10 h-10 text-blue-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeWidth="2" d="M4 12h2v6H4v-6zm6-4h2v10h-2V8zm6 2h2v8h-2v-8z" />
      </svg>
    )
  }
];

const PRICING_TIERS = [
  {
    name: 'Free',
    price: '$0.00/mo',
    features: ['100 API calls/day', '10 requests/minute', 'Past 5 years of data', 'Core financial statements'],
    popular: false
  },
  {
    name: 'Basic',
    price: '$5.99/mo',
    features: ['5,000 API calls/day', '50 requests/minute', 'Past 10 years of data', 'All financial endpoints'],
    popular: true
  },
  {
    name: 'Pro',
    price: '$19.99/mo',
    features: ['20,000 API calls/day', '200 requests/minute', 'Full historical data', 'All financial endpoints', 'Priority email support'],
    popular: false
  }
];

const DOCS_PARAMS = [
  { name: 'ticker', type: 'string', desc: 'Ticker symbol of the company (e.g. AAPL)' },
  { name: 'start', type: 'number', desc: 'Starting fiscal year' },
  { name: 'end', type: 'number', desc: 'Ending fiscal year' },
  { name: 'quarter', type: 'boolean', desc: 'Return quarterly data instead of annual' },
  { name: 'api_key', type: 'string', desc: 'Your Finqual API authentication key' }
];

const DOCS_ENDPOINTS = [
  {
    path: '/income-statement',
    description: 'Retrieve annual or quarterly income statements for a given ticker.',
    exampleUrl:
      'https://finqual.leapcell.app/income-statement?ticker=AAPL&start=2020&end=2025&quarter=false&api_key=YOUR_API_KEY',
    exampleOutput: `{
  "ticker": "AAPL",
  "financials": {
    "2025": {
      "totalRevenue": 416161000000,
      "costOfRevenue": 220960000000,
      "grossProfit": 195201000000,
      "sellingGeneralAndAdministration": 27601000000,
      "researchAndDevelopment": 34550000000,
      "otherOperatingIncomeExpense": 0,
      "operatingIncome": 133050000000,
      "interestExpense": 416161000000,
      "otherNonOperatingIncomeExpense": 415840000000,
      "pretaxIncome": 132729000000,
      "taxProvision": 20719000000,
      "netIncome": 112010000000
    }
  }
}`
  },
  {
    path: '/balance-sheet',
    description: 'Access company balance sheet data including assets, liabilities, and equity.',
    exampleUrl:
      'https://finqual.leapcell.app/balance-sheet?ticker=AAPL&start=2020&end=2025&quarter=false&api_key=YOUR_API_KEY',
    exampleOutput: `{
  "ticker": "AAPL",
  "financials": {
    "2025": {
      "totalAssets": 359241000000,
      "currentAssets": 147957000000,
      "otherShortTermInvestments": 18763000000,
      "receivables": 108891000000,
      "inventory": 5718000000,
      "otherCurrentAssets": 14585000000,
      "totalNonCurrentAssets": 211284000000,
      "netPpe": 49834000000,
      "goodwill": 0,
      "investmentsAndAdvances": 77723000000,
      "otherNon-currentAssets": 0,
      "totalLiabilitiesNetMinorityInterest": 285508000000,
      "currentLiabilities": 165631000000,
      "accountsPayable": 69860000000,
      "currentDebt": 12393000000,
      "currentCapitalLeaseObligation": 1579000000,
      "otherCurrentLiabilities": 66387000000,
      "totalNonCurrentLiabilitiesNetMinorityInterest": 119877000000,
      "longTermDebt": 90678000000,
      "longTermCapitalLeaseObligation": 10911000000,
      "otherNon-currentLiabilities": 0,
      "stockholdersEquity": 73733000000,
      "capitalStock": 0,
      "retainedEarnings": -14264000000,
      "sharesOutstanding": 14776353000
    }
  }
}`
  },
  {
    path: '/cash-flow-statement',
    description: 'Retrieve operating, investing, and financing cash flow data.',
    exampleUrl:
      'https://finqual.leapcell.app/cash-flow-statement?ticker=AAPL&start=2020&end=2025&quarter=false&api_key=YOUR_API_KEY',
    exampleOutput: `{
  "ticker": "AAPL",
  "financials": {
    "2025": {
      "operatingCashFlow": 111482000000,
      "depreciationAndAmortization": 11698000000,
      "investingCashFlow": 15195000000,
      "financingCashFlow": -120686000000,
      "endCashPosition": 35934000000
    }
  }
}`
  },
  {
    path: '/profitability-ratios',
    description: 'Evaluate margins and returns including ROE, ROA, and gross margin.',
    exampleUrl:
      'https://finqual.leapcell.app/profitability-ratios?ticker=AAPL&start=2020&end=2025&quarter=false&api_key=YOUR_API_KEY',
    exampleOutput: `{
  "ticker": "AAPL",
  "financials": {
    "2025": {
      "sg&aRatio": 6.63,
      "r&dRatio": 8.30,
      "operatingMargin": 31.97,
      "grossMargin": 46.91,
      "roa": 13.18,
      "roe": 151.91,
      "roic": 54.98,
    }
  }
}`
  },
  {
    path: '/liquidity-ratios',
    description: 'Analyze short-term financial health using liquidity ratios.',
    exampleUrl:
      'https://finqual.leapcell.app/liquidity-ratios?ticker=AAPL&start=2020&end=2025&quarter=false&api_key=YOUR_API_KEY',
    exampleOutput: `{
  "ticker": "AAPL",
  "financials": {
    "2025": {
      "currentRatio": 0.89,
      "quickRatio": 0.85,
      "debt-to-equityRatio": 3.87,
    }
  }
}`
  }
];

// ---------- Shared Components ----------
function LogoMark() {
  return (
    <div className="flex items-end space-x-1" aria-hidden="true">
      <div className="w-1 h-3 bg-white rounded-sm" />
      <div className="w-1 h-5 bg-white rounded-sm" />
      <div className="w-1 h-4 bg-white rounded-sm" />
    </div>
  );
}

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-slate-950 text-white p-4 flex justify-between items-center font-sans shadow-lg">
      <div className="flex items-center space-x-3">
        <Link to="/" className="flex items-center space-x-3">
          <LogoMark />
          <div className="text-xl font-semibold tracking-tight text-white">Finqual</div>
        </Link>
      </div>
      <div className="flex justify-center items-center space-x-6 text-white font-medium text-base">
        <Link to="/" className="hover:text-blue-400 transition px-2">
          Home
        </Link>
        <span className="border-l border-slate-700 h-5" />
        <DocsDropdown />
        <span className="border-l border-slate-700 h-5" />
        <Link to="/pricing" className="hover:text-blue-400 transition px-2">
          Pricing
        </Link>
      </div>
      <div className="w-12" />
    </nav>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 text-sm py-6 mt-12 border-t border-slate-800 px-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Left */}
        <p>© {new Date().getFullYear()} Finqual. All rights reserved.</p>

        {/* Center */}
        <div className="flex items-center gap-2 text-slate-400 text-base">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 8l9 6 9-6M4 6h16a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z"
            />
          </svg>
          <span>finqual.app@gmail.com</span>
        </div>

        {/* Right */}
        <div className="flex flex-col items-center sm:items-end gap-2">
          {/* Top row */}
          <div className="space-x-4">
            <Link to="/" className="hover:text-white transition">
              Home
            </Link>
            <Link to="/docs" className="hover:text-white transition">
              Docs
            </Link>
            <Link to="/pricing" className="hover:text-white transition">
              Pricing
            </Link>
          </div>

          {/* Bottom row */}
          <div className="space-x-4 text-slate-500 text-xs">
            <Link to="/terms" className="hover:text-white transition">
              Terms
            </Link>
            <Link to="/privacy" className="hover:text-white transition">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function ContentWrapper({ children }) {
  return (
    <div className="bg-slate-950 min-h-screen flex flex-col">
      <div className="border-b border-slate-800" />
      <div className="flex-grow px-6 md:px-12 py-12 md:py-20 text-white">{children}</div>
      <Footer />
    </div>
  );
}

// ---------- Pages ----------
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
            Financial data API covering normalised, clean and consistent income statements, balance sheets, cash flows, and key ratios
            - built for developers and retail investors. Over <span className="font-semibold">5000+ tickers</span>{' '}
            supported, with historical data spanning <span className="font-semibold">20+ years</span> including quarterly
            reports generated directly from SEC filings.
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
            Our aim is to provide high-quality, reliable financial statements and key ratios to developers, analysts, and researchers—without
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

function PricingPage() {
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
              <p className="text-3xl font-bold text-blue-400 mb-4">{tier.price}</p>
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
      </div>
    </ContentWrapper>
  );
}

function DocsPage() {
  const groups = useMemo(
    () => [
      {
        title: 'Financial statements',
        items: DOCS_ENDPOINTS.filter((e) => ['/income-statement', '/balance-sheet', '/cash-flow-statement'].includes(e.path))
      },
      {
        title: 'Financial ratios',
        items: DOCS_ENDPOINTS.filter((e) => ['/profitability-ratios', '/liquidity-ratios'].includes(e.path))
      }
    ],
    []
  );

  const [query, setQuery] = useState('');
  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return groups;
    return groups
      .map((g) => ({
        ...g,
        items: g.items.filter((i) => i.path.toLowerCase().includes(q) || i.description.toLowerCase().includes(q))
      }))
      .filter((g) => g.items.length > 0);
  }, [groups, query]);

  const [activeId, setActiveId] = useState(toId(DOCS_ENDPOINTS[0]?.path || '/income-statement'));
  const ignoreObserverRef = useRef(false);
  const ignoreTimerRef = useRef(null);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    setActiveId(id);

    ignoreObserverRef.current = true;
    if (ignoreTimerRef.current) window.clearTimeout(ignoreTimerRef.current);

    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${id}`);

    ignoreTimerRef.current = window.setTimeout(() => {
      ignoreObserverRef.current = false;
    }, 600);
  };

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash) setActiveId(hash);

    const els = DOCS_ENDPOINTS.map((e) => document.getElementById(toId(e.path))).filter(Boolean);
    if (els.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (ignoreObserverRef.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (a.boundingClientRect.top ?? 0) - (b.boundingClientRect.top ?? 0));
        if (visible[0]?.target?.id) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: [0, 0.1, 0.25] }
    );

    els.forEach((el) => obs.observe(el));

    return () => {
      obs.disconnect();
      if (ignoreTimerRef.current) window.clearTimeout(ignoreTimerRef.current);
    };
  }, []);

  const ParamsTable = () => (
    <div className="mb-6">
      <p className="text-xs uppercase tracking-wide text-slate-500 mb-2">Parameters</p>
      <table className="w-full text-left text-slate-300 text-sm">
        <thead>
          <tr className="text-slate-400">
            <th className="py-2 font-medium">Parameter</th>
            <th className="py-2 font-medium">Type</th>
            <th className="py-2 font-medium">Description</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {DOCS_PARAMS.map((p) => (
            <tr key={p.name}>
              <td className="py-3 font-mono text-blue-400">{p.name}</td>
              <td className="py-3">
                <span className="px-2 py-0.5 rounded bg-slate-800 text-xs">{p.type}</span>
              </td>
              <td className="py-3">{p.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <ContentWrapper>
        <Helmet>
          <title>Finqual API Docs | Free Financial Fundamentals Data API</title>
          <meta
            name="description"
            content="Finqual API documentation for financial fundamentals. Learn how to query income statements, balance sheets, cash flow statements, and key ratios via simple endpoints."
          />
          <link rel="canonical" href="https://finqual.app/docs" />

          {/* Optional (nice for sharing + CTR) */}
          <meta property="og:type" content="website" />
          <meta property="og:site_name" content="Finqual" />
          <meta property="og:url" content="https://finqual.app/docs" />
          <meta property="og:title" content="Finqual API Docs | Free Financial Fundamentals Data API" />
          <meta
            property="og:description"
            content="Docs for the Finqual fundamentals API: income statements, balance sheets, cash flow statements, and financial ratios."
          />

          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="Finqual API Docs | Free Financial Fundamentals Data API" />
          <meta
            name="twitter:description"
            content="Docs for the Finqual fundamentals API: income statements, balance sheets, cash flow statements, and financial ratios."
          />
        </Helmet>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-semibold text-white mb-2">API Documentation</h1>
        <p className="text-slate-300 mb-10 max-w-3xl">
          Access Finqual’s financial endpoints, including income statements, balance sheets, cash flows, and key ratios.
          Use the sidebar to jump between sections quickly.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10">
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                <div className="text-sm font-semibold text-white mb-3">On this page</div>
                <div className="mb-4">
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search endpoints…"
                    className="w-full rounded-md bg-slate-950 border border-slate-800 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                  />
                </div>

                <nav className="space-y-4">
                  {filteredGroups.map((g) => (
                    <div key={g.title}>
                      <div className="text-xs uppercase tracking-wide text-slate-500 mb-2">{g.title}</div>
                      <div className="space-y-1">
                        {g.items.map((item) => {
                          const id = toId(item.path);
                          const active = id === activeId;
                          return (
                            <button
                              key={item.path}
                              type="button"
                              onClick={() => scrollTo(id)}
                              className={`block w-full text-left px-2 py-1.5 rounded-md text-sm transition ${
                                active
                                  ? "bg-blue-500/10 text-blue-300 border border-blue-500/30"
                                  : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                              }`}
                            >
                              {item.path}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </nav>
              </div>
            </div>
          </aside>

          <div className="space-y-6">
            {DOCS_ENDPOINTS.map((ep) => {
              const id = toId(ep.path);
              return (
                <div id={id} key={ep.path}>
                  <EndpointCard ep={ep} ParamsTable={ParamsTable} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
        <nav className="sr-only" aria-hidden="true">
          {DOCS_ENDPOINTS.map((ep) => (
            <Link key={ep.path} to={`/docs${ep.path}`} tabIndex={-1}>
              {ep.path} API documentation
            </Link>
          ))}
        </nav>
    </ContentWrapper>
  );
}

function DocsEndpointPage() {
  const { slug } = useParams();

  const ep = useMemo(() => {
    const normalized = `/${slug}`;
    return DOCS_ENDPOINTS.find((e) => e.path === normalized);
  }, [slug]);

  if (!ep) {
    return (
      <ContentWrapper>
        <Helmet>
          <title>Docs Not Found | Finqual API</title>
          <meta name="robots" content="noindex" />
        </Helmet>

        <div className="max-w-3xl mx-auto">
          <h1 className="text-2xl font-semibold text-white mb-2">Endpoint not found</h1>
          <p className="text-slate-300 mb-6">
            That docs endpoint doesn’t exist. Go back to the docs index.
          </p>
          <Link className="text-blue-400 hover:text-blue-300" to="/docs">
            ← Back to API Documentation
          </Link>
        </div>
      </ContentWrapper>
    );
  }

  const description = `Documentation for the Finqual ${ep.path} endpoint. ${ep.description} Includes parameters, example request, and example output.`;

  // reuse your ParamsTable from DocsPage by redefining it here (same code)
  const ParamsTable = () => (
    <div className="mb-6">
      <p className="text-xs uppercase tracking-wide text-slate-500 mb-2">Parameters</p>
      <table className="w-full text-left text-slate-300 text-sm">
        <thead>
          <tr className="text-slate-400">
            <th className="py-2 font-medium">Parameter</th>
            <th className="py-2 font-medium">Type</th>
            <th className="py-2 font-medium">Description</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {DOCS_PARAMS.map((p) => (
            <tr key={p.name}>
              <td className="py-3 font-mono text-blue-400">{p.name}</td>
              <td className="py-3">
                <span className="px-2 py-0.5 rounded bg-slate-800 text-xs">{p.type}</span>
              </td>
              <td className="py-3">{p.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <ContentWrapper>
      <Helmet>
        <title>{`${ep.path} Endpoint | Finqual API Docs`}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={`https://finqual.app/docs${ep.path}`} />
      </Helmet>

      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <Link className="text-blue-400 hover:text-blue-300 text-sm" to="/docs">
            ← Back to API Documentation
          </Link>
        </div>

        <EndpointCard ep={ep} ParamsTable={ParamsTable} />
      </div>
    </ContentWrapper>
  );
}

function EndpointCard({ ep, ParamsTable }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="scroll-mt-28 bg-slate-900 border border-slate-800 rounded-xl p-6">
      <h2 className="text-xl font-semibold text-blue-400 mb-2">{ep.path}</h2>
      <div className="border-b border-slate-800 mb-4" />
      <p className="text-slate-400 mb-4">{ep.description}</p>

      <p className="text-xs uppercase tracking-wide text-slate-500 mb-2">Example request</p>

      <div className="relative mb-4 flex">
        {/* Code block */}
        <pre className="flex-1 bg-slate-950 border border-slate-800 text-blue-300 text-sm font-mono rounded-l-md px-4 py-2 whitespace-pre-wrap break-all">
          {ep.exampleUrl}
        </pre>

        {/* Copy container */}
        <div className="w-24 bg-slate-900 border border-l-0 border-slate-800 rounded-r-md flex items-center justify-center">
          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText(ep.exampleUrl);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
            className="
              text-xs
              bg-slate-800 hover:bg-slate-700
              text-slate-200
              px-3 py-1.5
              rounded-md
              font-medium
              transition
              select-none
            "
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>

      <div className="border-t border-slate-800 my-6" />

      <ParamsTable />

      <div className="border-t border-slate-800 my-6" />

      <p className="text-xs uppercase tracking-wide text-slate-500 mb-2">Example output</p>
      <pre className="bg-slate-950 border border-slate-800 p-4 rounded-md font-mono text-sm text-slate-200 overflow-x-auto">
        {ep.exampleOutput}
      </pre>
    </div>
  );
}

function RegisterPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const tier = useMemo(() => {
    const params = new URLSearchParams(location.search);
    const t = (params.get('tier') || 'free').toLowerCase();

    if (t === 'basic') return 'basic';
    if (t === 'pro') return 'pro';
    return 'free';
  }, [location.search]);

  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  // API key generation handled by backend and emailed to user
  const FREE_ENDPOINT = 'https://finqual.leapcell.app/internal/get-free-api';
  const PRO_CHECKOUT_ENDPOINT = 'https://finqual.leapcell.app/start-checkout';

  const onSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanEmail = email.trim();
    const emailOk = !!cleanEmail && cleanEmail.includes('@') && cleanEmail.includes('.') && cleanEmail.length <= 254;
    if (!emailOk) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setStatus('loading');

    if (tier === 'free') {
      // Free tier: fire-and-forget (CORS can block reads). Backend emails the key.
      try {
        await fetch(FREE_ENDPOINT + '?to_email=' + encodeURIComponent(cleanEmail), {
          method: 'POST',
          cache: 'no-store',
          mode: 'no-cors'
        });
      } catch {
        // Ignore; request may still reach the server.
      }
      setStatus('success');
      return;
    }

    // Pro tier: start Stripe checkout and redirect the user to the returned URL.
    try {
      const res = await fetch(PRO_CHECKOUT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email: cleanEmail, tier })
      });

      if (!res.ok) {
        const body = await res.text().catch(() => '');
        const suffix = body ? ': ' + body.slice(0, 120) : '';
        throw new Error('Checkout request failed (' + res.status + ')' + suffix);
      }

      const text = await res.text();
      let checkoutUrl = '';

      // Accept either JSON ({ url: "..." }) or plain-text URL.
      try {
        const parsed = JSON.parse(text);
        checkoutUrl =
          parsed?.url ||
          parsed?.checkout_url ||
          parsed?.checkoutUrl ||
          parsed?.data?.url ||
          parsed?.data?.checkout_url ||
          '';
      } catch {
        checkoutUrl = (text || '').trim();
      }

      const urlOk = !!checkoutUrl && (checkoutUrl.startsWith('https://') || checkoutUrl.startsWith('http://'));
      if (!urlOk) {
        throw new Error('Checkout URL not returned by server.');
      }

      // Open Stripe Checkout in a new tab
      window.open(checkoutUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {
      // IMPORTANT: don't swallow errors; otherwise redirect failures look like nothing happened.
      setStatus('error');
      setErrorMsg(err?.message || 'Unable to start checkout.');
    }
  };

  return (
    <ContentWrapper>
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-semibold text-white">Get your API key</h1>
            <p className="text-slate-300 mt-2">
              Enter your email to{' '}
              {tier === 'free'
                ? 'generate a Free API key.'
                : `subscribe to ${tier === 'basic' ? 'Basic' : 'Pro'}.`}
            </p>
          </div>
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold border ${
              tier === 'free'
                ? 'bg-slate-800/60 text-slate-200 border-slate-700'
                : tier === 'basic'
                  ? 'bg-blue-500/10 text-blue-300 border-blue-500/30'
                  : 'bg-purple-500/10 text-purple-300 border-purple-500/30'
            }`}
          >
            {tier === 'free' ? 'Free' : tier === 'basic' ? 'Basic' : 'Pro'}
          </span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <form onSubmit={onSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-white mb-2">Email address</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="you@company.com"
                className="w-full rounded-md bg-slate-950 border border-slate-800 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
              />
              <p className="text-xs text-slate-500 mt-2">
                {tier === 'free'
                  ? 'We use your email to identify your API key and usage tier.'
                  : `We’ll use this email for your ${tier === 'basic' ? 'Basic' : 'Pro'} subscription and to deliver your API key.`}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex items-center justify-center px-5 py-3 rounded-md bg-blue-500 hover:bg-blue-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium transition"
              >
                {status === 'loading'
                  ? tier === 'free'
                    ? 'Generating…'
                    : 'Redirecting…'
                  : tier === 'free'
                    ? 'Generate API key'
                    : 'Pay with Stripe'}    
              </button>

              <button
                type="button"
                onClick={() => navigate('/pricing')}
                className="inline-flex items-center justify-center px-5 py-3 rounded-md bg-slate-800 hover:bg-slate-700 text-white font-medium transition"
              >
                View pricing
              </button>

              <button
                type="button"
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-blue-900 hover:bg-slate-700 text-white font-medium transition"
              >
                ← Back
              </button>

            </div>

            {status === 'error' && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-sm text-red-200">
                {errorMsg || 'Something went wrong. Please try again.'}
              </div>
            )}

            {status === 'success' && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4">
                <div className="text-emerald-200 font-semibold mb-2">Success</div>
                <p className="text-slate-200 text-sm">
                  Your API key has been generated and emailed to <span className="font-semibold">{email}</span>.
                </p>
              </div>
            )}

            {status === 'loading' && tier !== 'free' && (
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 text-sm text-blue-200">
                Redirecting you to checkout…
              </div>
            )}
          </form>
        </div>
      </div>
    </ContentWrapper>
  );
}

function SuccessPage() {
  return (
    <ContentWrapper>
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-3xl font-semibold text-white mb-3">Payment successful</h1>
        <p className="text-slate-300 mb-8">
          Thanks for subscribing! Your API key will be generated automatically and emailed to you shortly.
          If there are any issues, please do not hesitate to email me at finqual.app@gmail.com
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/docs"
            className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-blue-500 hover:bg-blue-600 text-white font-medium transition"
          >
            View documentation
          </Link>

          <Link
            to="/pricing"
            className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-slate-800 hover:bg-slate-700 text-white font-medium transition"
          >
            Back to pricing
          </Link>
        </div>
      </div>
    </ContentWrapper>
  );
}

function TermsPage() {
  return (
    <ContentWrapper>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-semibold text-white mb-3">Terms of Service</h1>
        <p className="text-slate-300 mb-8">
          These Terms of Service (“Terms”) govern your access to and use of the Finqual website and API service
          (the “Service”). By accessing or using the Service, you agree to these Terms. If you do not agree,
          do not use the Service.
        </p>

        <div className="text-left space-y-8">
          <section>
            <h2 className="text-xl font-semibold text-white mb-2">1. The Service</h2>
            <p className="text-slate-300">
              Finqual provides programmatic access to fundamental financial data for US-listed equities,
              including financial statements and derived metrics. The Service may change over time, and we
              may add, remove, or modify features, endpoints, or limits.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">2. Accounts and API Keys</h2>
            <p className="text-slate-300">
              You are responsible for safeguarding your API key(s). Do not share your keys publicly. You are
              responsible for all activity that occurs using your keys, including any usage by third parties
              with access to your credentials.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">3. Plans, Billing, and Refunds</h2>
            <p className="text-slate-300">
              Paid plans are billed in advance and renew automatically unless canceled. Fees are generally
              non-refundable except where required by law. If you believe you were charged in error, contact
              us and we’ll review your request.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">4. Acceptable Use</h2>
            <p className="text-slate-300 mb-3">
              You agree not to misuse the Service. This includes (but is not limited to):
            </p>
            <ul className="list-disc pl-6 text-slate-300 space-y-2">
              <li>Attempting to bypass rate limits, quotas, or access restrictions.</li>
              <li>Reverse engineering, scraping, or extracting data in a way that exceeds your plan limits.</li>
              <li>Using the Service to disrupt, harm, or interfere with the Service or other users.</li>
              <li>Sharing, reselling, sublicensing, or redistributing the data or API access except as permitted under your plan.</li>
              <li>Using the Service for unlawful purposes.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">5. Data License and Redistribution</h2>
            <p className="text-slate-300">
              The Service provides access to datasets and responses that are owned or licensed by Finqual and
              made available to you under these Terms. Unless your plan explicitly allows it in writing,
              you may not resell, sublicense, or redistribute the data (including via a competing API, data
              feed, or downloadable dataset). You may use the data internally within your application(s) or
              research workflows consistent with your plan.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">6. Rate Limits and Quotas</h2>
            <p className="text-slate-300">
              Your use of the Service may be subject to rate limits, quotas, or usage caps depending on your
              plan. We may enforce or adjust these limits to protect reliability and prevent abuse.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">7. Availability and Support</h2>
            <p className="text-slate-300">
              We aim to keep the Service available and reliable, but we do not guarantee uninterrupted
              availability. Maintenance, outages, or third-party issues may occur. For support, email{" "}
              <span className="font-medium">finqual.app@gmail.com</span>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">8. Disclaimer</h2>
            <p className="text-slate-300">
              The Service is provided for informational purposes only and does not constitute investment,
              legal, or tax advice. The Service is provided “as is” and “as available” without warranties of
              any kind. You are solely responsible for how you use the data and any decisions you make based
              on it.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">9. Limitation of Liability</h2>
            <p className="text-slate-300">
              To the maximum extent permitted by law, Finqual will not be liable for any indirect, incidental,
              special, consequential, or punitive damages, or for any loss of profits, revenue, data, or
              goodwill arising from or related to your use of the Service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">10. Termination</h2>
            <p className="text-slate-300">
              We may suspend or terminate access to the Service if you violate these Terms or if we need to
              protect the Service or other users. You may stop using the Service at any time.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">11. Changes to These Terms</h2>
            <p className="text-slate-300">
              We may update these Terms from time to time. If we make material changes, we will update this
              page. Continued use of the Service after changes take effect constitutes acceptance of the
              updated Terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">12. Contact</h2>
            <p className="text-slate-300">
              Questions about these Terms? Email{" "}
              <span className="font-medium">finqual.app@gmail.com</span>.
            </p>
          </section>

          <p className="text-slate-400 text-sm">
            Last updated: January 10, 2026
          </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link
            to="/privacy"
            className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-slate-800 hover:bg-slate-700 text-white font-medium transition"
          >
            View Privacy Policy
          </Link>

          <Link
            to="/docs"
            className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-blue-500 hover:bg-blue-600 text-white font-medium transition"
          >
            View documentation
          </Link>
        </div>
      </div>
    </ContentWrapper>
  );
}

function PrivacyPage() {
  return (
    <ContentWrapper>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-semibold text-white mb-3">Privacy Policy</h1>
        <p className="text-slate-300 mb-8">
          This Privacy Policy explains how Finqual collects, uses, and shares information when you use the
          Finqual website and API service (the “Service”).
        </p>

        <div className="text-left space-y-8">
          <section>
            <h2 className="text-xl font-semibold text-white mb-2">1. Information We Collect</h2>
            <ul className="list-disc pl-6 text-slate-300 space-y-2">
              <li>
                <span className="font-medium text-white">Account information:</span> such as your email address and
                plan/subscription status.
              </li>
              <li>
                <span className="font-medium text-white">API usage information:</span> such as request timestamps,
                endpoints requested, response status codes, and usage volume (for rate limiting, reliability,
                and billing).
              </li>
              <li>
                <span className="font-medium text-white">Payment information:</span> payments are processed by
                third-party payment providers. Finqual does not store your full payment card details.
              </li>
              <li>
                <span className="font-medium text-white">Technical information:</span> such as basic device/browser
                information and IP address (commonly logged for security and abuse prevention).
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">2. How We Use Information</h2>
            <ul className="list-disc pl-6 text-slate-300 space-y-2">
              <li>Provide, operate, and maintain the Service.</li>
              <li>Generate and manage API keys and enforce rate limits.</li>
              <li>Process payments and manage subscriptions.</li>
              <li>Detect, prevent, and respond to abuse, fraud, and security issues.</li>
              <li>Communicate with you about updates, support, and service changes.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">3. How We Share Information</h2>
            <p className="text-slate-300 mb-3">
              We do not sell your personal information. We may share information with:
            </p>
            <ul className="list-disc pl-6 text-slate-300 space-y-2">
              <li>
                <span className="font-medium text-white">Service providers</span> (e.g., hosting, analytics, payment
                processing) who help us operate the Service.
              </li>
              <li>
                <span className="font-medium text-white">Legal and safety reasons</span> if required by law or to protect
                the rights, safety, and security of Finqual, our users, or the public.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">4. Data Retention</h2>
            <p className="text-slate-300">
              We retain personal information and usage logs for as long as needed to operate the Service, comply
              with legal obligations, resolve disputes, and enforce our agreements.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">5. Security</h2>
            <p className="text-slate-300">
              We take reasonable measures to protect information, but no method of transmission or storage is
              100% secure. Please keep your API key confidential.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">6. Your Choices</h2>
            <p className="text-slate-300">
              You may request access, correction, or deletion of your account information by emailing{" "}
              <span className="font-medium">finqual.app@gmail.com</span>. We may need to retain certain records for legal,
              security, or operational reasons.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">7. Cookies</h2>
            <p className="text-slate-300">
              We may use cookies or similar technologies to keep the site functioning and to understand usage.
              If you prefer, you can control cookies through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">8. Changes to This Policy</h2>
            <p className="text-slate-300">
              We may update this Privacy Policy from time to time. We will post the updated version on this page.
              Continued use of the Service after changes take effect constitutes acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-2">9. Contact</h2>
            <p className="text-slate-300">
              Questions about privacy? Email{" "}
              <span className="font-medium">finqual.app@gmail.com</span>.
            </p>
          </section>

          <p className="text-slate-400 text-sm">
            Last updated: January 10, 2026
          </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link
            to="/terms"
            className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-slate-800 hover:bg-slate-700 text-white font-medium transition"
          >
            View Terms of Service
          </Link>

          <Link
            to="/docs"
            className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-blue-500 hover:bg-blue-600 text-white font-medium transition"
          >
            View documentation
          </Link>
        </div>
      </div>
    </ContentWrapper>
  );
}

const STORAGE_KEY = "cookieConsent";

export default function App() {
  const [consent, setConsent] = useState(null);

  useEffect(() => {
    setConsent(localStorage.getItem(STORAGE_KEY));
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/docs" element={<DocsPage />} />
        <Route path="/docs/:slug" element={<DocsEndpointPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/googlesheets" element={<GoogleSheetsPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
      </Routes>

      <CookieConsent
        onAccept={() => setConsent("accepted")}
        onReject={() => setConsent("rejected")}
      />

      {consent === "accepted" ? <Analytics /> : null}
    </Router>
  );
}
