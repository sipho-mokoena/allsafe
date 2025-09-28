"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";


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
          message: "This link appears suspicious. We recommend not clicking it."
        });
      } else {
        setResult({
          isSafe: true,
          message: "This link appears safe to visit."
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

  return (
    <div className="flex flex-col items-center justify-center w-full h-full">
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
            </div>
          </div>

          {result && (
            <div className={`mt-4 p-4 rounded-md ${result.isSafe ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              <h3 className="font-semibold mb-1">Result</h3>
              <p>{result.message}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
