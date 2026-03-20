// src/components/gallery/TutorialTemplate.jsx
import ContentWrapper from "../layout/ContentWrapper";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useState } from "react";

const codeBlockStyle = {
  background: "#111827",
  color: "#f8fafc",
  padding: "1rem",
  borderRadius: "8px",
  overflowX: "auto",
  margin: "1rem 0",
  fontSize: "0.9rem",
  lineHeight: "1.5rem",
  whiteSpace: "pre-wrap",
  wordBreak: "break-all",
  position: "relative",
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
  apiKeyLink = "/get-api-key"
}) {

  const [copiedIndex, setCopiedIndex] = useState(null);

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  return (
    <ContentWrapper>
      <div style={{ padding: "0rem 2rem", maxWidth: "800px", margin: "0 auto" }}>
        <Helmet>
          <title>{title}</title>
          <meta name="description" content={description} />
        </Helmet>

        {/* Hero section matching your theme */}
        <div className="max-w-5xl mx-auto text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-white">
            {title}
        </h1>
        <p className="text-base md:text-base text-gray-300 leading-snug">
            Make sure you have an API key to start running <span className="font-semibold text-white">Finqual</span> queries instantly.
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-4 mt-2">
            <Link
            to="/register?tier=free"
            className="bg-blue-500 text-white px-5 py-2.5 rounded-md font-medium text-sm hover:bg-blue-600 transition"
            >
            Get Your Free API Key →
            </Link>
        </div>
        </div>
        <div className="border-t border-slate-800 my-4" />
        <p style={paragraphStyle}>{description}</p>

        {steps.map((step, i) => (
          <div key={i}>
            <h2 style={sectionTitleStyle}>{step.title}</h2>
            <p style={paragraphStyle}>{step.text}</p>

            {codeBlocks[i] && (
              <div style={{ position: "relative" }}>
                <pre style={codeBlockStyle}>
                  <code>{codeBlocks[i]}</code>
                </pre>
                <button
                  onClick={() => handleCopy(codeBlocks[i], i)}
                  style={{
                    position: "absolute",
                    top: "0.5rem",
                    right: "0.5rem",
                    padding: "0.25rem 0.5rem",
                    fontSize: "0.75rem",
                    borderRadius: "4px",
                    border: "none",
                    backgroundColor: copiedIndex === i ? "#10b981" : "#2563eb",
                    color: "#fff",
                    cursor: "pointer",
                  }}
                >
                  {copiedIndex === i ? "Copied!" : "Copy"}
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

        {/* Bottom buttons: Back to Gallery + Get API Key side by side */}
        <div style={{ marginTop: "3rem", display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
        <Link 
            to={backLink} 
            style={{
            display: "inline-block",
            padding: "0.75rem 1.5rem",
            backgroundColor: "#2563eb",
            color: "#fff",
            fontWeight: 600,
            borderRadius: "8px",
            textDecoration: "none",
            transition: "background-color 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = "#1d4ed8"}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = "#2563eb"}
        >
            ← Back to Gallery
        </Link>

        <Link
            to="/register?tier=free"
            style={{
            display: "inline-block",
            padding: "0.75rem 1.5rem",
            backgroundColor: "#10b981",
            color: "#fff",
            fontWeight: 600,
            borderRadius: "8px",
            textDecoration: "none",
            transition: "background-color 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = "#059669"}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = "#10b981"}
        >
            Get Your Free API Key →
        </Link>
        </div>

      </div>
    </ContentWrapper>
  );
}