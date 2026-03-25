"use client";

import { useState } from "react";

export default function Home() {
  const [price, setPrice] = useState<string | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchPrice() {
    setLoading(true);
    setError(null);
    setCopied(false);
    try {
      const res = await fetch("/api/price");
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setPrice(data.price);
        setDate(data.date);
      }
    } catch {
      setError("Failed to fetch price");
    }
    setLoading(false);
  }

  async function copyPrice() {
    if (!price) return;
    await navigator.clipboard.writeText(price);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div style={styles.body}>
      <div style={styles.card}>
        <h1 style={styles.title}>Chicago Metro Gas Price</h1>
        <p style={styles.subtitle}>Regular — Current Avg (AAA)</p>

        <div style={styles.priceDisplay}>
          {loading ? "Loading..." : price ? `$${price}` : "—"}
        </div>

        {date && <p style={styles.date}>as of {date}</p>}

        <div style={styles.buttons}>
          <button style={styles.btn} onClick={fetchPrice} disabled={loading}>
            {loading ? "Fetching..." : "Get Price"}
          </button>

          {price && (
            <button
              style={{ ...styles.btn, ...styles.copyBtn }}
              onClick={copyPrice}
            >
              {copied ? "Copied!" : "Copy Price"}
            </button>
          )}
        </div>

        {error && <p style={styles.error}>{error}</p>}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  body: {
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    background: "#1a1a2e",
    color: "#eee",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    margin: 0,
  },
  card: {
    background: "#16213e",
    borderRadius: 16,
    padding: 40,
    textAlign: "center",
    maxWidth: 400,
    width: "90%",
    boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
  },
  title: { fontSize: "1.4rem", marginBottom: 8 },
  subtitle: { color: "#888", fontSize: "0.9rem", marginBottom: 32 },
  priceDisplay: {
    fontSize: "3rem",
    fontWeight: 700,
    color: "#4ecca3",
    margin: "24px 0",
    minHeight: 60,
  },
  date: { color: "#888", fontSize: "0.85rem", marginBottom: 16 },
  buttons: { display: "flex", gap: 12, justifyContent: "center" },
  btn: {
    background: "#4ecca3",
    color: "#1a1a2e",
    border: "none",
    padding: "14px 24px",
    fontSize: "1rem",
    fontWeight: 600,
    borderRadius: 8,
    cursor: "pointer",
  },
  copyBtn: {
    background: "#e8e8e8",
  },
  error: { color: "#e74c3c", marginTop: 16, fontSize: "0.85rem" },
};
