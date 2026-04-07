// src/components/gallery/TutorialTemplate.jsx
import ContentWrapper from "../layout/ContentWrapper";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { normalizeId } from "../../utils/helpers";

const codeBlockStyle = {
  background: "#0b1220",
  color: "#f8fafc",
  padding: "1.25rem",
  borderRadius: "12px",
  overflowX: "auto",
  margin: "1rem 0",
  fontSize: "0.95rem",
  lineHeight: "1.6rem",
  whiteSpace: "pre-wrap",
  wordBreak: "break-all",
  position: "relative",
  border: "1px solid rgba(255,255,255,0.06)",
  boxShadow: "0 8px 24px rgba(2,6,23,0.6)",
  fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, 'Roboto Mono', 'Source Code Pro', monospace",
  borderLeft: "4px solid rgba(37,99,235,0.9)",
};

const sectionTitleStyle = { fontSize: "1.25rem", marginTop: "2rem", fontWeight: 600, color: "#fff" };
const paragraphStyle = { fontSize: "1rem", color: "#d1d5db", margin: "0.75rem 0" };
const figureStyle = { width: "100%", margin: "0.5rem auto 1.5rem", display: "block", borderRadius: "8px" };
const captionStyle = { textAlign: "center", fontSize: "0.85rem", color: "#9ca3af", marginBottom: "2rem" };

export default function TutorialPage({
  title,
  description,
  steps = [],
  codeBlocks = [],
  images = [],
  captions = [],
  backLink = "/gallery",
  apiKeyLink = "/register?tier=free",
}) {
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [activeId, setActiveId] = useState(steps[0] ? normalizeId(`${steps[0].title}-0`) : null);
  const ignoreObserverRef = useRef(false);
  const ignoreTimerRef = useRef(null);

  useEffect(() => {
    const els = steps
      .map((s, i) => document.getElementById(normalizeId(`${s.title}-${i}`)))
      .filter(Boolean);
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
  }, [steps]);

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

  const handleCopy = (text, index) => {
    try {
      navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1500);
    } catch (e) {
      // ignore
    }
  };

  return (
    <ContentWrapper>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-6 px-4">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-white">{title}</h1>
          <p className="text-slate-300 mt-3 max-w-3xl mx-auto">{description}</p>
          <div className="mt-4 flex items-center justify-center gap-3">
            <Link to={apiKeyLink} className="bg-blue-500 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-blue-600">Get API Key</Link>
            <Link to="/docs" className="border border-slate-700 text-slate-200 px-4 py-2 rounded-md text-sm">Docs</Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 px-4">
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                <div className="text-sm font-semibold text-white mb-3">On this page</div>

                <nav className="space-y-3">
                  {steps.map((s, i) => {
                    const id = normalizeId(`${s.title}-${i}`);
                    const active = id === activeId;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => scrollTo(id)}
                        className={`block w-full text-left px-2 py-2 rounded-md text-sm transition ${
                          active
                            ? 'bg-blue-500/10 text-blue-300 border border-blue-500/30'
                            : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold ${active ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-400'}`}>
                            {i + 1}
                          </div>
                          <div>
                            <div className="font-medium">{s.title}</div>
                            <div className="text-xs text-slate-400 mt-0.5">{(s.text || '').slice(0, 60)}{(s.text || '').length > 60 ? '…' : ''}</div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>
          </aside>

          <div className="space-y-6">
            {steps.map((step, i) => (
              <div id={normalizeId(`${step.title}-${i}`)} key={i} className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                <h2 style={sectionTitleStyle}>{step.title}</h2>
                <p style={paragraphStyle}>{step.text}</p>

                {codeBlocks[i] && (
                  <div style={{ position: 'relative' }}>
                    <pre style={codeBlockStyle}>
                      <code>{codeBlocks[i]}</code>
                    </pre>
                    <button
                      onClick={() => handleCopy(codeBlocks[i], i)}
                      style={{
                        position: 'absolute',
                        top: '0.5rem',
                        right: '0.5rem',
                        padding: '0.25rem 0.5rem',
                        fontSize: '0.75rem',
                        borderRadius: '4px',
                        border: 'none',
                        backgroundColor: copiedIndex === i ? '#10b981' : '#2563eb',
                        color: '#fff',
                        cursor: 'pointer',
                      }}
                    >
                      {copiedIndex === i ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                )}

                {images[i] && (
                  <>
                    <img src={images[i]} alt={captions[i] || `Figure ${i + 1}`} style={figureStyle} />
                    {captions[i] && <div style={captionStyle}>{captions[i]}</div>}
                  </>
                )}
              </div>
            ))}

            <div className="flex gap-3 justify-center mt-4">
              <Link to={backLink} className="px-4 py-2 rounded-md bg-slate-800 border border-slate-700 text-slate-200 hover:bg-slate-800/90">← Back to Gallery</Link>
              <Link to={apiKeyLink} className="px-4 py-2 rounded-md bg-blue-500 text-white font-semibold hover:bg-blue-600">Get Free API Key</Link>
            </div>
          </div>
        </div>
      </div>
    </ContentWrapper>
  );
}