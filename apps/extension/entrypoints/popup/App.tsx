import { useState } from "react";
import "./App.css";

function App() {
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

  const checkCurrentTab = async () => {
    try {
      const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
      if (tab.url) {
        setUrl(tab.url);
        // Trigger check automatically
        setTimeout(() => {
          const checkButton = document.getElementById('check-button') as HTMLButtonElement;
          if (checkButton) checkButton.click();
        }, 100);
      }
    } catch (error) {
      console.error("Error getting current tab:", error);
    }
  };

  return (
    <>
      <div className="header">
        <h1>AllSafe Cybersecurity</h1>
      </div>
      
      <div className="content">
        <p>Inspect suspicious links before clicking</p>
        
        <div className="urlChecker">
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter URL to check"
            className="urlInput"
          />
          <div className="buttonGroup">
            <button 
              type="button"
              id="check-button"
              className="checkButton"
              onClick={checkUrl}
              disabled={loading || !url}
            >
              {loading ? "Checking..." : "Check Link"}
            </button>
            <button 
              type="button"
              className="currentTabButton"
              onClick={checkCurrentTab}
            >
              Check Current Tab
            </button>
          </div>
        </div>

        {result && (
          <div className={`result ${result.isSafe ? 'safe' : 'unsafe'}`}>
            <h2>Result</h2>
            <p>{result.message}</p>
          </div>
        )}

        <div className="examples">
          <h3>Try these examples:</h3>
          <ul>
            <li><button type="button" onClick={() => setUrl("https://google.com")}>https://google.com</button></li>
            <li><button type="button" onClick={() => setUrl("http://phishing-example.com")}>http://phishing-example.com</button></li>
            <li><button type="button" onClick={() => setUrl("https://secure-bank-login.scam")}>https://secure-bank-login.scam</button></li>
          </ul>
        </div>
      </div>
    </>
  );
}

export default App;