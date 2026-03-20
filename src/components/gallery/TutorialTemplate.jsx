// src/components/gallery/TutorialTemplate.jsx
import ContentWrapper from "../layout/ContentWrapper";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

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
  backLink = "/gallery"
}) {
  return (
    <ContentWrapper>
      <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
        <Helmet>
          <title>{title}</title>
          <meta name="description" content={description} />
        </Helmet>

        <h1 style={{ fontSize: "2rem", fontWeight: 700, color: "#fff" }}>{title}</h1>
        <p style={paragraphStyle}>{description}</p>

        {steps.map((step, i) => (
          <div key={i}>
            <h2 style={sectionTitleStyle}>{step.title}</h2>
            <p style={paragraphStyle}>{step.text}</p>
            {codeBlocks[i] && (
              <pre style={codeBlockStyle}>
                <code>{codeBlocks[i]}</code>
              </pre>
            )}
            {images[i] && (
              <>
                <img src={images[i]} alt={captions[i] || `Figure ${i + 1}`} style={figureStyle} />
                {captions[i] && <div style={captionStyle}>{captions[i]}</div>}
              </>
            )}
          </div>
        ))}

        {/* Back to gallery */}
        <div style={{ marginTop: "3rem", textAlign: "center" }}>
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
        </div>
      </div>
    </ContentWrapper>
  );
}