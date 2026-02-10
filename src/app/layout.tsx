import type { Metadata } from "next";
import { Figtree, Kanit } from "next/font/google";
import { Toaster } from "sonner";

import { Background } from "@/components/site/background";
import "./globals.css";

const displayFont = Kanit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const bodyFont = Figtree({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Fastbreak Event Dashboard",
  description:
    "Full-stack dashboard for organizing, tracking, and updating sports events.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${bodyFont.variable} ${displayFont.variable} antialiased`}>
        <Background />
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
