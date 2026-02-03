import React, { useEffect, useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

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

// Assumes you already have this in your codebase (like your DocsPage)
function ContentWrapper({ children }) {
  return (
    <div className="bg-slate-950 min-h-screen flex flex-col">
      <div className="border-b border-slate-800" />
      <div className="flex-grow px-6 md:px-12 py-12 md:py-20 text-white">{children}</div>
      <Footer />
    </div>
  );
}

function toId(s) {
  return String(s || "")
    .trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

function SectionCard({ id, title, children }) {
  return (
    <section id={id} className="bg-slate-900 border border-slate-800 rounded-xl p-6">
      <h2 className="text-xl font-semibold text-white mb-3">{title}</h2>
      <div className="text-slate-300 space-y-4 leading-relaxed">{children}</div>
    </section>
  );
}

function InlineCode({ children }) {
  return (
    <span className="font-mono text-blue-300 bg-slate-950 border border-slate-800 rounded px-1.5 py-0.5">
      {children}
    </span>
  );
}

function Callout({ title, children }) {
  return (
    <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
      {title ? <div className="text-sm font-semibold text-white mb-2">{title}</div> : null}
      <div className="text-slate-300 text-sm leading-relaxed space-y-2">{children}</div>
    </div>
  );
}

function FormulaCard({ title, description, example, notes }) {
  const [copied, setCopied] = useState(false);

  return (
    <div className="scroll-mt-28 bg-slate-900 border border-slate-800 rounded-xl p-6">
      <h3 className="text-xl font-semibold text-blue-400 mb-2">{title}</h3>
      <div className="border-b border-slate-800 mb-4" />

      {description ? <p className="text-slate-400 mb-4">{description}</p> : null}

      <p className="text-xs uppercase tracking-wide text-slate-500 mb-2">Example formula</p>

      <div className="relative mb-4 flex">
        <pre className="flex-1 bg-slate-950 border border-slate-800 text-blue-300 text-sm font-mono rounded-l-md px-4 py-2 whitespace-pre-wrap break-all">
          {example}
        </pre>

        <div className="w-24 bg-slate-900 border border-l-0 border-slate-800 rounded-r-md flex items-center justify-center">
          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText(example);
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1500);
            }}
            className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-md font-medium transition select-none"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>

      {notes ? (
        <>
          <div className="border-t border-slate-800 my-4" />
          <div className="text-slate-400 text-sm space-y-2">{notes}</div>
        </>
      ) : null}
    </div>
  );
}

export default function GoogleSheetsPage() {
  // Keep this stable (no need to memoize a literal array)
  const SECTIONS = [
    { title: "Overview", id: toId("Overview") },
    { title: "Getting started", id: toId("Getting started") },
    { title: "Formulas", id: toId("Formulas") },
    { title: "Troubleshooting", id: toId("Troubleshooting") },
  ];

  const [query, setQuery] = useState("");
  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SECTIONS;
    return SECTIONS.filter((s) => s.title.toLowerCase().includes(q));
  }, [query]); // SECTIONS is stable

  const [activeId, setActiveId] = useState(SECTIONS[0]?.id || "overview");
  const ignoreObserverRef = useRef(false);
  const ignoreTimerRef = useRef(null);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    setActiveId(id);

    ignoreObserverRef.current = true;
    if (ignoreTimerRef.current) window.clearTimeout(ignoreTimerRef.current);

    el.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);

    ignoreTimerRef.current = window.setTimeout(() => {
      ignoreObserverRef.current = false;
    }, 600);
  };

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) setActiveId(hash);

    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (els.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (ignoreObserverRef.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (a.boundingClientRect.top ?? 0) - (b.boundingClientRect.top ?? 0));
        if (visible[0]?.target?.id) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: [0, 0.1, 0.25] }
    );

    els.forEach((el) => obs.observe(el));

    return () => {
      obs.disconnect();
      if (ignoreTimerRef.current) window.clearTimeout(ignoreTimerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // SECTIONS is stable, observe once

  return (
    <ContentWrapper>
      <Helmet>
        <title>Finqual for Google Sheets | Spreadsheet Connector</title>
        <meta
          name="description"
          content="Use Finqual in Google Sheets to retrieve clean, normalized fundamental financial data with simple formulas. Learn how to set an API key and use FINQUAL and FINQUALX."
        />
        <link rel="canonical" href="https://finqual.app/googlesheets" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Finqual" />
        <meta property="og:url" content="https://finqual.app/googlesheets" />
        <meta property="og:title" content="Finqual for Google Sheets | Spreadsheet Connector" />
        <meta
          property="og:description"
          content="Retrieve income statements, balance sheets, cash flows, and ratios in Sheets using FINQUAL and FINQUALX."
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Finqual for Google Sheets | Spreadsheet Connector" />
        <meta
          name="twitter:description"
          content="Retrieve income statements, balance sheets, cash flows, and ratios in Sheets using FINQUAL and FINQUALX."
        />
      </Helmet>

      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-semibold text-white mb-2">Finqual for Google Sheets</h1>
        <p className="text-slate-300 mb-10 max-w-3xl">
          A spreadsheet connector backed by Finqual, a third-party financial data service, that allows users to retrieve
          clean, normalized fundamental financial data using simple formulas.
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
                    placeholder="Search sections…"
                    className="w-full rounded-md bg-slate-950 border border-slate-800 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                  />
                </div>

                <nav className="space-y-1">
                  {filteredSections.map((s) => {
                    const active = s.id === activeId;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => scrollTo(s.id)}
                        className={`block w-full text-left px-2 py-1.5 rounded-md text-sm transition ${
                          active
                            ? "bg-blue-500/10 text-blue-300 border border-blue-500/30"
                            : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                        }`}
                      >
                        {s.title}
                      </button>
                    );
                  })}
                </nav>

                <div className="mt-4 pt-4 border-t border-slate-800">
                  <Link
                    to="/docs"
                    className="text-sm text-slate-300 hover:text-white underline underline-offset-4"
                  >
                    View API endpoints
                  </Link>
                </div>
              </div>
            </div>
          </aside>

          <div className="space-y-6">
            <SectionCard id={toId("Overview")} title="Overview">
              <p>
                Instead of manually copying financial statements from websites or importing CSV files, Finqual lets users
                populate income statements, balance sheets, cash flow data, and financial ratios directly inside a
                spreadsheet. Data is automatically structured into tables and ready for analysis, modeling, and
                dashboards.
              </p>

              <Callout title="What you get">
                <ul className="list-disc pl-5 space-y-1">
                  <li>Clean, normalized fundamentals</li>
                  <li>Structured tables returned directly into your sheet</li>
                  <li>Works well for valuation models, screens, and dashboards</li>
                </ul>
              </Callout>
            </SectionCard>

            <SectionCard id={toId("Getting started")} title="Getting started">
              <ol className="list-decimal pl-5 space-y-2">
                <li>Install the connector and open any spreadsheet.</li>
                <li>
                  Set your API key once via <InlineCode>Extensions → Finqual → Set API Key</InlineCode>.
                </li>
                <li>Enter a formula and the data will populate into the sheet.</li>
              </ol>

              <Callout title="API key storage">
                <p>Your key is stored per user, so you don’t need to place it in cells.</p>
              </Callout>
            </SectionCard>

            {/* Formulas section */}
            <SectionCard id={toId("Formulas")} title="Formulas">
            <div className="space-y-6">
                <FormulaCard
                title="FINQUAL"
                description="Query any endpoint using a query string. Recommended when you want full flexibility over parameters."
                example={`FINQUAL("/profitability-ratios", "ticker=AAPL&start=2020&end=2025&quarter=false")`}
                notes={
                    <>
                    <p>
                        Syntax: <InlineCode>FINQUAL(endpoint, queryString)</InlineCode>
                    </p>
                    </>
                }
                />

                <FormulaCard
                title="FINQUALX"
                description="Template-friendly helper for cell-driven models. Builds query parameters automatically from common inputs."
                example={`FINQUALX("/profitability-ratios", "AAPL", 2020, 2025, FALSE)`}
                notes={
                    <>
                    <p>
                        Syntax: <InlineCode>FINQUALX(endpoint, ticker, startYear, endYear, quarter)</InlineCode>
                    </p>
                    <p className="text-slate-500">
                        Example with cells: <InlineCode>FINQUALX(endpointCell, tickerCell, startYearCell, endYearCell, quarterCell)</InlineCode>
                    </p>
                    </>
                }
                />
            </div>
            </SectionCard>

            {/* Troubleshooting section */}
            <SectionCard id={toId("Troubleshooting")} title="Troubleshooting">

            <h3 className="text-lg font-semibold text-white">API key not set</h3>
            <p className="text-slate-300">
                If the formula returns an error indicating the key is missing, set your key via:
            </p>

            <p className="text-slate-400">
                <InlineCode>Extensions → Finqual → Set API Key</InlineCode>
            </p>

            <div className="border-t border-slate-800 my-6" />

            <h3 className="text-lg font-semibold text-white">HTTP errors</h3>
            <p className="text-slate-300">
                When the API returns an error response, the formula outputs a small table containing:
            </p>

            <ul className="list-disc pl-5 text-slate-400 space-y-1">
                <li>Status code</li>
                <li>Requested URL</li>
                <li>Response body</li>
            </ul>

            <div className="border-t border-slate-800 my-6" />

            <h3 className="text-lg font-semibold text-white">No data returned</h3>
            <ul className="list-disc pl-5 text-slate-400 space-y-1">
                <li>Check the ticker symbol</li>
                <li>Expand the year range</li>
                <li>Toggle quarterly vs annual</li>
            </ul>

            </SectionCard>
          </div>
        </div>

        <nav className="sr-only" aria-hidden="true">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} tabIndex={-1}>
              {s.title}
            </a>
          ))}
        </nav>
      </div>
    </ContentWrapper>
  );
}