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

export default function GoogleSheetsPage() {
  const SECTIONS = useMemo(
    () => [
      {
        title: "Overview",
        id: toId("Overview"),
      },
      {
        title: "Getting started",
        id: toId("Getting started"),
      },
      {
        title: "FINQUAL formula",
        id: toId("FINQUAL formula"),
      },
      {
        title: "FINQUALX formula",
        id: toId("FINQUALX formula"),
      },
      {
        title: "Output formatting",
        id: toId("Output formatting"),
      },
      {
        title: "Supported data",
        id: toId("Supported data"),
      },
      {
        title: "Troubleshooting",
        id: toId("Troubleshooting"),
      },
      {
        title: "More examples",
        id: toId("More examples"),
      },
    ],
    []
  );

  const [query, setQuery] = useState("");
  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SECTIONS;
    return SECTIONS.filter((s) => s.title.toLowerCase().includes(q));
  }, [SECTIONS, query]);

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
  }, [SECTIONS]);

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
          clean, normalized fundamental financial data using simple formulas. Use the sidebar to jump between sections.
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

              <Callout title="Two ways to use formulas">
                <p>
                  <InlineCode>FINQUAL</InlineCode> is the flexible “engine” for any endpoint and any query parameters.
                </p>
                <p>
                  <InlineCode>FINQUALX</InlineCode> is the spreadsheet-friendly helper for templates and cell-driven
                  inputs.
                </p>
              </Callout>
            </SectionCard>

            <SectionCard id={toId("Getting started")} title="Getting started">
              <ol className="list-decimal pl-5 space-y-2">
                <li>Install the connector and open any spreadsheet.</li>
                <li>
                  Set your API key once via <InlineCode>Extensions → Finqual → Set API Key</InlineCode>.
                </li>
                <li>Use the formulas below to retrieve data into your sheet.</li>
              </ol>

              <Callout title="API key storage">
                <p>
                  Your key is stored per user and does not need to be placed in cells when using the recommended
                  workflow.
                </p>
              </Callout>
            </SectionCard>

            <SectionCard id={toId("FINQUAL formula")} title="FINQUAL formula">
              <p>
                Use <InlineCode>FINQUAL</InlineCode> to retrieve data from any Finqual endpoint using a query string.
              </p>

              <div className="space-y-2">
                <div className="text-xs uppercase tracking-wide text-slate-500">Syntax</div>
                <div>
                  <InlineCode>FINQUAL(endpoint, queryString)</InlineCode>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs uppercase tracking-wide text-slate-500">Example</div>
                <div>
                  <InlineCode>
                    FINQUAL("/profitability-ratios", "ticker=AAPL&amp;start=2020&amp;end=2025&amp;quarter=false")
                  </InlineCode>
                </div>
              </div>

              <Callout title="Optional: pass the API key in the formula">
                <p>
                  If needed, you can pass a third argument, but setting the key in the menu is recommended.
                </p>
                <p>
                  <InlineCode>
                    FINQUAL("/profitability-ratios", "ticker=AAPL&amp;start=2020&amp;end=2025&amp;quarter=false",
                    "YOUR_API_KEY")
                  </InlineCode>
                </p>
              </Callout>

              <Callout title="When to prefer FINQUAL">
                <ul className="list-disc pl-5 space-y-1">
                  <li>Using endpoints beyond the common template fields</li>
                  <li>Adding custom parameters not covered by FINQUALX</li>
                  <li>Debugging requests (you can see parameters more explicitly)</li>
                </ul>
              </Callout>
            </SectionCard>

            <SectionCard id={toId("FINQUALX formula")} title="FINQUALX formula">
              <p>
                <InlineCode>FINQUALX</InlineCode> is designed for spreadsheet templates and cell-driven inputs. It builds
                the query string for you using common inputs: ticker, year range, and quarterly vs annual.
              </p>

              <div className="space-y-2">
                <div className="text-xs uppercase tracking-wide text-slate-500">Syntax</div>
                <div>
                  <InlineCode>FINQUALX(endpoint, ticker, startYear, endYear, quarter)</InlineCode>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs uppercase tracking-wide text-slate-500">Example</div>
                <div>
                  <InlineCode>FINQUALX("/profitability-ratios", "AAPL", 2020, 2025, FALSE)</InlineCode>
                </div>
              </div>

              <Callout title="Template-friendly usage">
                <p>
                  FINQUALX can reference input cells so a model can be reused across tickers and time ranges.
                </p>
                <p>
                  <InlineCode>FINQUALX(endpointCell, tickerCell, startYearCell, endYearCell, quarterCell)</InlineCode>
                </p>
              </Callout>

              <Callout title="Quarter input">
                <p>Accepts TRUE/FALSE, true/false, 1/0, yes/no. Blank values omit the quarter parameter.</p>
              </Callout>
            </SectionCard>

            <SectionCard id={toId("Output formatting")} title="Output formatting">
              <p>
                Finqual automatically converts API responses into structured spreadsheet tables. Depending on the
                endpoint, you may see:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Period-based tables (periods as columns, metrics as rows)</li>
                <li>Row-based tables (records with a header row)</li>
                <li>Key/value summaries for simple responses</li>
              </ul>

              <Callout title="Tip">
                <p>
                  Keep raw Finqual outputs in a dedicated tab (for example, “Data”) and reference them from your model
                  tabs (for example, “DCF”, “Ratios”, “Dashboard”).
                </p>
              </Callout>
            </SectionCard>

            <SectionCard id={toId("Supported data")} title="Supported data">
              <p>Common categories available through the connector include:</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Callout title="Financial statements">
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Income statements</li>
                    <li>Balance sheets</li>
                    <li>Cash flow statements</li>
                  </ul>
                </Callout>

                <Callout title="Financial ratios">
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Profitability ratios</li>
                    <li>Liquidity ratios</li>
                  </ul>
                </Callout>
              </div>

              <p className="text-sm text-slate-400">
                For a full list of endpoints and parameters, use the API documentation.
              </p>
            </SectionCard>

            <SectionCard id={toId("Troubleshooting")} title="Troubleshooting">
              <Callout title="API key not set">
                <p>
                  If you see an error indicating the key is missing, set it via{" "}
                  <InlineCode>Extensions → Finqual → Set API Key</InlineCode> and retry the formula.
                </p>
              </Callout>

              <Callout title="HTTP error response">
                <p>
                  If the API returns an error code, the formula returns a small table including the status code, the
                  requested URL, and the response body to help with debugging.
                </p>
              </Callout>

              <Callout title="No data returned">
                <ul className="list-disc pl-5 space-y-1">
                  <li>Verify the ticker symbol</li>
                  <li>Expand the year range</li>
                  <li>Try switching quarter between TRUE and FALSE</li>
                </ul>
              </Callout>
            </SectionCard>

            <SectionCard id={toId("More examples")} title="More examples">
              <p>
                For more detailed information on formulas, see{" "}
                <a
                  href="https://finqual.app/googlesheets"
                  className="text-blue-300 hover:text-blue-200 underline underline-offset-4"
                >
                  finqual.app/googlesheets
                </a>
                .
              </p>

              <Callout title="Next steps">
                <p>
                  If you’re building a model template, start with <InlineCode>FINQUALX</InlineCode> and input cells.
                  If you need advanced parameters or new endpoints, switch to <InlineCode>FINQUAL</InlineCode>.
                </p>
              </Callout>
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
