import type { Metadata } from "next";
import "./globals.css";
import { BRAND_LOGO_TEXT } from "@/lib/defaults";

export const metadata: Metadata = {
  title: `${BRAND_LOGO_TEXT} — Turnkey Event Production, Luxury Weddings & Corporate Summits ERP`,
  description:
    `Browse curated event packages, signature venues, bespoke decor themes, and gourmet catering menus powered directly by our ${BRAND_LOGO_TEXT} Production ERP.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans bg-[#09090B] text-[#FAFAFA] antialiased selection:bg-fuchsia-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
