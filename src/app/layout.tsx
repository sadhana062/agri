import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AgriBridge Global | B2B Agricultural Marketplace",
  description: "Directly connecting verified farms with national and international buyers for secure, high-volume crop procurement.",
  keywords: "agriculture, B2B marketplace, farming, crop exports, verified buyers, farm log, bulk crops",
  openGraph: {
    title: "AgriBridge Global | B2B Agricultural Marketplace",
    description: "Secure crop procurement direct from verified farmers to worldwide enterprise organizations.",
    type: "website",
    locale: "en_US",
    url: "https://agribridgeglobal.com",
    siteName: "AgriBridge Global",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased bg-background text-foreground`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
