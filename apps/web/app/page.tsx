"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import styles from "./page.module.css";

export default function Home() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<{
    isSafe: boolean;
    message: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const checkUrl = async () => {
    if (!url) return;

    setLoading(true);
    setResult(null);

    // Simulate API call to check URL safety
    try {
      // In a real app, this would call an actual security API
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Simple validation for demo purposes
      const isSuspicious =
        url.includes("phishing") ||
        url.includes("malware") ||
        url.includes("scam") ||
        !url.startsWith("https://");

      if (isSuspicious) {
        setResult({
          isSafe: false,
          message:
            "⚠️ This link appears suspicious. We recommend not clicking it.",
        });
      } else {
        setResult({
          isSafe: true,
          message: "✅ This link appears safe to visit.",
        });
      }
    } catch (error) {
      // Fixed: removed unused variable
      setResult({
        isSafe: false,
        message: "Error checking link. Please try again.",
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

        <Card className={styles.urlChecker}>
          <CardHeader>
            <CardTitle>URL Safety Checker</CardTitle>
            <CardDescription>
              Enter a URL to check if it&#39;s safe to visit
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Input
                  type="text"
                  value={url}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setUrl(e.target.value)
                  }
                  placeholder="Enter URL to check (e.g., https://example.com)"
                  className="w-full"
                />
              </div>
              <Button
                onClick={checkUrl}
                disabled={loading || !url}
                className="w-full"
              >
                {loading ? "Checking..." : "Check Link"}
              </Button>
            </div>
          </CardContent>
          {/* Fixed: removed unused CardFooter */}
        </Card>

        <Card className={styles.examples}>
          <CardHeader>
            <CardTitle>Examples</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Button
                variant="link"
                className="block text-left w-full p-0 h-auto"
                onClick={() => setUrl("https://google.com")}
              >
                https://google.com
              </Button>
              <Button
                variant="link"
                className="block text-left w-full p-0 h-auto"
                onClick={() => setUrl("http://phishing-example.com")}
              >
                http://phishing-example.com
              </Button>
              <Button
                variant="link"
                className="block text-left w-full p-0 h-auto"
                onClick={() => setUrl("https://secure-bank-login.scam")}
              >
                https://secure-bank-login.scam
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>

      <footer className={styles.footer}>
        <p>AllSafe Cybersecurity MVP - Protecting you online</p>
      </footer>
    </div>
  );
}
