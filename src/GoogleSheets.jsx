import React, { useEffect, useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 text-sm py-6 mt-12 border-t border-slate-800 px-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
        <p>© {new Date().getFullYear()} Finqual. All rights reserved.</p>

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

        <div className="flex flex-col items-center sm:items-end gap-2">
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

function toId(s) {
  return String(s || "")
    .trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

function InlineCode({ children }) {
  return (
    <span className="font-mono text-blue-300 bg-slate-950 border border-slate-800 rounded px-1.5 py-0.5">
      {children}
    </span>
  );
}

const SHEETS_PARAMS = [
  { name: "endpoint", type: "string", desc: "API endpoint path (e.g. /income-statement)" },
  { name: "ticker", type: "string", desc: "Ticker symbol (e.g. AAPL)" },
  { name: "start", type: "number", desc: "Starting fiscal year" },
  { name: "end", type: "number", desc: "Ending fiscal year" },
  { name: "quarter", type: "boolean", desc: "Return quarterly data instead of annual" },
];

function ParamsTable({ title = "Parameters", params = SHEETS_PARAMS }) {
  return (
    <div className="mb-6">
      <p className="text-xs uppercase tracking-wide text-slate-500 mb-2">{title}</p>
      <table className="w-full table-fixed text-left text-slate-300 text-sm">
        <thead>
          <tr className="text-slate-400">
            <th className="py-2 font-medium w-[25%]">Parameter</th>
            <th className="py-2 font-medium w-[25%]">Type</th>
            <th className="py-2 font-medium w-[60%]">Description</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {params.map((p) => (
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
}

/**
 * Docs-like card. Supports:
 * - title/description
 * - optional body
 * - optional example formula with copy
 * - optional parameters table
 * - optional extra content
 */
function SheetsDocCard({ item }) {
  const [copied, setCopied] = useState(false);

  return (
    <div className="scroll-mt-28 bg-slate-900 border border-slate-800 rounded-xl p-6">
      <h2 className="text-xl font-semibold text-blue-400 mb-2">{item.title}</h2>
      <div className="border-b border-slate-800 mb-4" />
      <p className="text-slate-400 mb-4">{item.description}</p>

      {item.body ? (
        <div className="text-slate-300 text-sm leading-relaxed space-y-3 mb-4">{item.body}</div>
      ) : null}

      {item.example ? (
        <>
          <p className="text-xs uppercase tracking-wide text-slate-500 mb-2">
            {item.exampleLabel || "Example formula"}
          </p>

          <div className="relative mb-4 flex">
            <pre className="flex-1 bg-slate-950 border border-slate-800 text-blue-300 text-sm font-mono rounded-l-md px-4 py-2 whitespace-pre-wrap break-all">
              {item.example}
            </pre>

            <div className="w-24 bg-slate-900 border border-l-0 border-slate-800 rounded-r-md flex items-center justify-center">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(item.example);
                  setCopied(true);
                  window.setTimeout(() => setCopied(false), 1500);
                }}
                className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-md font-medium transition select-none"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>
        </>
      ) : null}

      {item.showParams ? (
        <>
          <div className="border-t border-slate-800 my-6" />
          <ParamsTable title={item.paramsTitle || "Parameters"} params={item.params || SHEETS_PARAMS} />
        </>
      ) : null}

      {item.extra ? (
        <>
          <div className="border-t border-slate-800 my-6" />
          <div className="text-slate-300 text-sm leading-relaxed space-y-3">{item.extra}</div>
        </>
      ) : null}
    </div>
  );
}

const SHEETS_ITEMS = [
    {
      group: "Setup",
      title: "Getting started",
      description: "Install the connector, then get a free API key and save it once per user.",
      body: (
        <>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              Install the connector from the Google Workspace Marketplace{" "}
              <a
                href="https://workspace.google.com/marketplace/app/finqual/218031317945"
                target="_blank"
                rel="noreferrer"
                className="text-blue-400 hover:text-blue-300 underline underline-offset-2"
              >
                here
              </a>{" "}
              and open any spreadsheet.
            </li>

            <li>
              Get your API key (free one available{" "}
              <Link
                to="/register?tier=free"
                className="text-blue-400 hover:text-blue-300 underline underline-offset-2"
              >
                here
              </Link>
              ) and set it in Google Sheets via{" "}
              <InlineCode>Extensions → Finqual → Set API Key</InlineCode>.
            </li>

            <li>Enter a formula and the data will populate automatically.</li>
          </ol>
        </>
      ),
    },
    
    {
    group: "Formulas",
    title: "=FINQUALX",
    description: "Default function for Google Sheets, builds the query string for common inputs and outputs can be changed by modifying the formula.",
    example: `=FINQUALX("/income-statement", "AAPL", 2020, 2025, FALSE)`,
    showParams: true,
    paramsTitle: "Parameters",
    params: [
        { name: "endpoint", type: "string", desc: "Endpoint path (see API documentation for all endpoints)" },
        { name: "ticker", type: "string", desc: "Ticker symbol" },
        { name: "startYear", type: "number", desc: "Starting fiscal year" },
        { name: "endYear", type: "number", desc: "Ending fiscal year" },
        { name: "quarter", type: "boolean", desc: "Set to TRUE for quarterly data and FALSE for annual data" },
    ],
    extra: (
        <>
        <p className="text-slate-400">
            Syntax: <InlineCode>=FINQUALX(endpoint, ticker, startYear, endYear, quarter)</InlineCode>
        </p>
        </>
    ),
    },

    {
    group: "Formulas",
    title: "=FINQUAL",
    description: "Query any endpoint using a query string. Best when you want full flexibility over parameters.",
    example: `=FINQUAL("/balance-sheet", "ticker=AAPL&start=2020&end=2025&quarter=false")`,
    showParams: true,
    paramsTitle: "Parameters",
    params: [
        { name: "endPoint", type: "string", desc: "Endpoint path (see API documentation for all endpoints)"},
        { name: "queryString", type: "string", desc: "Endpoint query string parameters"},
    ],
    extra: (
        <>
        <p className="text-slate-400">
            Syntax: <InlineCode>=FINQUAL(endPoint, queryString)</InlineCode>
        </p>
        </>
    ),
    },

  {
    group: "Troubleshooting",
    title: "Common issues",
    description: "Most issues come down to API key setup, invalid inputs, or API errors.",
    body: (
      <>
        <h3 className="text-lg font-semibold text-white">API key not set</h3>
        <p className="text-slate-300">
          If a formula returns an error about a missing key, set it via{" "}
          <InlineCode>Extensions → Finqual → Set API Key</InlineCode> and retry.
        </p>

        <div className="border-t border-slate-800 my-6" />

        <h3 className="text-lg font-semibold text-white">HTTP errors</h3>
        <p className="text-slate-300">
          If the API returns an error response, the formula outputs a small table to help debugging:
        </p>
        <ul className="list-disc pl-5 text-slate-400 space-y-1">
          <li>Status code</li>
          <li>Requested URL</li>
          <li>Response body</li>
        </ul>

        <div className="border-t border-slate-800 my-6" />

        <h3 className="text-lg font-semibold text-white">No data returned</h3>
        <ul className="list-disc pl-5 text-slate-400 space-y-1">
          <li>Verify the ticker symbol</li>
          <li>Expand the year range</li>
          <li>Toggle quarterly vs annual</li>
        </ul>
      </>
    ),
  },
];

export default function GoogleSheetsPage() {
  const groups = useMemo(() => {
    const byGroup = {};
    for (const item of SHEETS_ITEMS) {
      byGroup[item.group] = byGroup[item.group] || [];
      byGroup[item.group].push(item);
    }
    return Object.keys(byGroup).map((title) => ({ title, items: byGroup[title] }));
  }, []);

  const [query, setQuery] = useState("");
  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return groups;
    return groups
      .map((g) => ({
        ...g,
        items: g.items.filter(
          (i) => i.title.toLowerCase().includes(q) || i.description.toLowerCase().includes(q)
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [groups, query]);

  const firstId = toId(SHEETS_ITEMS[0]?.title || "overview");
  const [activeId, setActiveId] = useState(firstId);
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

    const els = SHEETS_ITEMS.map((i) => document.getElementById(toId(i.title))).filter(Boolean);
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
  }, []);

  return (
    <ContentWrapper>
      <Helmet>
        <title>Finqual for Google Sheets | Spreadsheet Connector</title>
        <meta
          name="description"
          content="Connector documentation for using Finqual inside Google Sheets. Setup, formulas, parameters, and troubleshooting."
        />
        <link rel="canonical" href="https://finqual.app/googlesheets" />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Finqual" />
        <meta property="og:url" content="https://finqual.app/googlesheets" />
        <meta property="og:title" content="Finqual for Google Sheets | Spreadsheet Connector" />
        <meta
          property="og:description"
          content="Docs for the Finqual spreadsheet connector: setup, formulas, parameters, and troubleshooting."
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Finqual for Google Sheets | Spreadsheet Connector" />
        <meta
          name="twitter:description"
          content="Docs for the Finqual spreadsheet connector: setup, formulas, parameters, and troubleshooting."
        />
      </Helmet>

      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-semibold text-white mb-2">Google Sheets Connector</h1>
        <p className="text-slate-300 mb-10 max-w-3xl">
          Retrieve clean, normalized fundamental financial data directly inside Sheets using simple formulas.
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
                    placeholder="Search…"
                    className="w-full rounded-md bg-slate-950 border border-slate-800 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                  />
                </div>

                <nav className="space-y-4">
                  {filteredGroups.map((g) => (
                    <div key={g.title}>
                      <div className="text-xs uppercase tracking-wide text-slate-500 mb-2">{g.title}</div>
                      <div className="space-y-1">
                        {g.items.map((item) => {
                          const id = toId(item.title);
                          const active = id === activeId;
                          return (
                            <button
                              key={item.title}
                              type="button"
                              onClick={() => scrollTo(id)}
                              className={`block w-full text-left px-2 py-1.5 rounded-md text-sm transition ${
                                active
                                  ? "bg-blue-500/10 text-blue-300 border border-blue-500/30"
                                  : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                              }`}
                            >
                              {item.title}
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
            {SHEETS_ITEMS.map((item) => {
              const id = toId(item.title);
              return (
                <div id={id} key={item.title}>
                  <SheetsDocCard item={item} />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <nav className="sr-only" aria-hidden="true">
        {SHEETS_ITEMS.map((item) => (
          <a key={item.title} href={`#${toId(item.title)}`} tabIndex={-1}>
            {item.title} documentation
          </a>
        ))}
      </nav>
    </ContentWrapper>
  );
}
