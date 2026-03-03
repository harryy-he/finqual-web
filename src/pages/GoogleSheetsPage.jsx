import { useMemo, useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import ContentWrapper from '../components/layout/ContentWrapper';
import SheetsDocCard from '../components/docs/SheetsDocCard';
import { SHEETS_ITEMS } from '../data/sheetsData';
import { normalizeId } from '../utils/helpers';

function InlineCode({ children }) {
  return (
    <span className="font-mono text-blue-300 bg-slate-950 border border-slate-800 rounded px-1.5 py-0.5">
      {children}
    </span>
  );
}

const BODY_COMPONENTS = {
  setup: (
    <>
      <ol className="list-decimal pl-5 space-y-2 text-slate-300 text-sm">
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
  troubleshooting: (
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
};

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

  const firstId = normalizeId(SHEETS_ITEMS[0]?.title || "overview");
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

    const els = SHEETS_ITEMS.map((i) => document.getElementById(normalizeId(i.title))).filter(Boolean);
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
                          const id = normalizeId(item.title);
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
              const id = normalizeId(item.title);
              const bodyComponent = item.body ? BODY_COMPONENTS[item.body] : null;
              
              return (
                <div id={id} key={item.title}>
                  <div className="scroll-mt-28 bg-slate-900 border border-slate-800 rounded-xl p-6">
                    <h2 className="text-xl font-semibold text-blue-400 mb-2">{item.title}</h2>
                    <div className="border-b border-slate-800 mb-4" />
                    <p className="text-slate-400 mb-4">{item.description}</p>

                    {bodyComponent ? (
                      <div className="text-slate-300 text-sm leading-relaxed space-y-3 mb-4">
                        {bodyComponent}
                      </div>
                    ) : null}

                    <SheetsDocCard item={item} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <nav className="sr-only" aria-hidden="true">
        {SHEETS_ITEMS.map((item) => (
          <a key={item.title} href={`#${normalizeId(item.title)}`} tabIndex={-1}>
            {item.title} documentation
          </a>
        ))}
      </nav>
    </ContentWrapper>
  );
}
