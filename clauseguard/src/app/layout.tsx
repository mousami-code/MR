import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ClauseGuard | AI Contract Risk Analysis",
  description: "Protect your business from hidden contract risks. AI-powered clause analysis that flags dangers, explains risks in plain English, and suggests counter-proposals.",
  keywords: ["contract analysis", "legal AI", "risk detection", "clause review", "business protection"],
  authors: [{ name: "ClauseGuard" }],
  openGraph: {
    title: "ClauseGuard | AI Contract Risk Analysis",
    description: "Protect your business from hidden contract risks",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
