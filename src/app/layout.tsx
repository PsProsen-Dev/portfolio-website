import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Prosenjit Paul - AI Automation Entrepreneur | PsProsen-Dev",
  description: "AI Automation Entrepreneur · Agentic Systems Architect · Founder, We Digital Mitra. Building autonomous AI systems that run businesses without human intervention.",
  keywords: "AI automation, agentic systems, multi-agent, We Digital Mitra, WDM, AI entrepreneur, Kolkata",
  authors: [{ name: "Prosenjit Paul" }],
  openGraph: {
    title: "Prosenjit Paul - AI Automation Entrepreneur",
    description: "Building autonomous AI systems that run businesses without human intervention",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
