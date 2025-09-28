"use client";

import { useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<{ isSafe: boolean; message: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const checkUrl = async () => {
    if (!url) return;
    
    setLoading(true);
    setResult(null);
    
    // Simulate API call to check URL safety
    try {
      // In a real app, this would call an actual security API
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simple validation for demo purposes
      const isSuspicious = url.includes("phishing") || url.includes("malware") || 
                          url.includes("scam") || !url.startsWith("https://");
      
      if (isSuspicious) {
        setResult({
          isSafe: false,
          message: "⚠️ This link appears suspicious. We recommend not clicking it."
        });
      } else {
        setResult({
          isSafe: true,
          message: "✅ This link appears safe to visit."
        });
      }
    } catch (error) {
      setResult({
        isSafe: false,
        message: "Error checking link. Please try again."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>AllSafe Cybersecurity</h1>
        <p>Inspect suspicious links before clicking</p>
        
        <div className={styles.urlChecker}>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter URL to check (e.g., https://example.com)"
            className={styles.urlInput}
          />
          <button 
            type="button"
            className={`${styles.checkButton} ${styles.secondary}`}
            onClick={checkUrl}
            disabled={loading || !url}
          >
            {loading ? "Checking..." : "Check Link"}
          </button>
        </div>

        {result && (
          <div className={`${styles.result} ${result.isSafe ? styles.safe : styles.unsafe}`}>
            <h2>Result</h2>
            <p>{result.message}</p>
          </div>
        )}

        <div className={styles.examples}>
          <h3>Try these examples:</h3>
          <ul>
            <li><button type="button" onClick={() => setUrl("https://google.com")}>https://google.com</button></li>
            <li><button type="button" onClick={() => setUrl("http://phishing-example.com")}>http://phishing-example.com</button></li>
            <li><button type="button" onClick={() => setUrl("https://secure-bank-login.scam")}>https://secure-bank-login.scam</button></li>
          </ul>
        </div>
      </main>
      
      <footer className={styles.footer}>
        <p>AllSafe Cybersecurity MVP - Protecting you online</p>
      </footer>
    </div>
  );
}