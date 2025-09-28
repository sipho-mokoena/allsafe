import { useState } from "react";
import "./App.css";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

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
    } catch (error) { // Fixed: removed unused variable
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
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-xl">AllSafe Cybersecurity</CardTitle>
          <CardDescription>Inspect suspicious links before clicking</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Enter URL to check"
                className="w-full"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Button 
                id="check-button"
                onClick={checkUrl}
                disabled={loading || !url}
                className="w-full"
              >
                {loading ? "Checking..." : "Check Link"}
              </Button>
              <Button 
                variant="outline"
                onClick={checkCurrentTab}
                className="w-full"
              >
                Check Current Tab
              </Button>
            </div>
          </div>

          {result && (
            <div className={`mt-4 p-4 rounded-md ${result.isSafe ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              <h3 className="font-semibold mb-1">Result</h3>
              <p>{result.message}</p>
            </div>
          )}

          <div className="mt-6">
            <h3 className="text-sm font-medium mb-2">Try these examples:</h3>
            <div className="space-y-1">
              <Button variant="link" className="block text-left w-full p-0 h-auto" onClick={() => setUrl("https://google.com")}>
                https://google.com
              </Button>
              <Button variant="link" className="block text-left w-full p-0 h-auto" onClick={() => setUrl("http://phishing-example.com")}>
                http://phishing-example.com
              </Button>
              <Button variant="link" className="block text-left w-full p-0 h-auto" onClick={() => setUrl("https://secure-bank-login.scam")}>
                https://secure-bank-login.scam
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

export default App;