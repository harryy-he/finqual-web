import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const STORAGE_KEY = "cookieConsent"; // "accepted" | "rejected"

export default function CookieConsent({ onAccept, onReject }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(STORAGE_KEY);
    if (!consent) setShow(true);
  }, []);

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, "accepted");
    setShow(false);
    onAccept?.();
  };

  const reject = () => {
    localStorage.setItem(STORAGE_KEY, "rejected");
    setShow(false);
    onReject?.();
  };

  if (!show) return null;

  return (
    <div style={styles.wrap}>
      <div style={styles.card}>
        <div style={styles.text}>
          We use cookies to improve the site and understand usage.{" "}
          <Link to="/privacy" style={styles.link}>Learn more</Link>.
        </div>

        <div style={styles.actions}>
          <button onClick={reject} style={styles.secondary}>Reject</button>
          <button onClick={accept} style={styles.primary}>Accept</button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrap: {
    position: "fixed",
    left: 0,
    right: 0,
    bottom: 16,
    display: "flex",
    justifyContent: "center",
    zIndex: 9999,
    padding: "0 12px",
  },
  card: {
    width: "min(920px, 100%)",
    background: "#111",
    color: "#fff",
    borderRadius: 14,
    padding: 16,
    display: "flex",
    gap: 12,
    alignItems: "center",
    justifyContent: "space-between",
    boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
  },
  text: { lineHeight: 1.4, fontSize: 14 },
  link: { color: "#9ad0ff" },
  actions: { display: "flex", gap: 8, flexShrink: 0 },
  primary: {
    background: "#4CAF50",
    border: "none",
    padding: "10px 14px",
    borderRadius: 10,
    color: "#fff",
    cursor: "pointer",
  },
  secondary: {
    background: "transparent",
    border: "1px solid rgba(255,255,255,0.35)",
    padding: "10px 14px",
    borderRadius: 10,
    color: "#fff",
    cursor: "pointer",
  },
};
