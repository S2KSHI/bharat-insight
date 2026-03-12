import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bharat-Insight | AI-Driven India Data Platform",
  description: "Professional multi-tenant analytics platform powered by Indian public data and Gemini AI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
