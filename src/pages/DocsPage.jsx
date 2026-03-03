import { useMemo, useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from "react-helmet-async";
import ContentWrapper from '../components/layout/ContentWrapper';
import EndpointCard from '../components/docs/EndpointCard';
import ParamsTable from '../components/docs/ParamsTable';
import { DOCS_ENDPOINTS, DOCS_PARAMS } from '../data/docsData';
import { toId } from '../utils/helpers';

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
      },
      {
        title: 'SEC filings',
        items: DOCS_ENDPOINTS.filter((e) => ['/13f', '/insider-transactions'].includes(e.path))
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
          Access Finqual's financial endpoints, including income statements, balance sheets, cash flows, and key ratios.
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

export default DocsPage;
