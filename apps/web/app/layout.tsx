import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Link from "next/link";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "AllSafe Cybersecurity - Link Inspector",
  description: "Inspect suspicious links before clicking to stay safe online",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <nav className="border-b">
          <div className="flex container mx-auto px-4 py-2">
            <Link href="/" className="font-bold text-lg mr-4">
              AllSafe
            </Link>
            <Link href="/test" className="text-blue-600 hover:underline">
              Test Components
            </Link>
          </div>
        </nav>
        <div className="container mx-auto px-4 py-8">{children}</div>
      </body>
    </html>
  );
}
