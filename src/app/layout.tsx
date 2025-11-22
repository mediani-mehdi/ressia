import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ressia - Premium Japanese Seafood Cuisine | 海鮮 Kaisen",
  description:
    "Experience authentic Japanese seafood cuisine with over 30 years of culinary excellence. Premium sashimi, sushi, tempura, and grilled dishes crafted by master chefs.",
  keywords: [
    "Japanese restaurant",
    "seafood",
    "sashimi",
    "sushi",
    "tempura",
    "authentic Japanese cuisine",
    "premium dining",
    "Tokyo cuisine",
    "Michelin star",
  ],
  authors: [{ name: "Ressia Restaurant" }],
  openGraph: {
    title: "Ressia - Premium Japanese Seafood Cuisine",
    description:
      "Authentic Japanese seafood with 30+ years of culinary excellence. 3 Michelin Stars.",
    siteName: "Ressia",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ressia - Premium Japanese Seafood Cuisine",
    description:
      "Authentic Japanese seafood with 30+ years of culinary excellence",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
