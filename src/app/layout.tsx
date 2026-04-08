import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Calendar — Interactive Date Range Picker",
  description:
    "A polished, interactive wall calendar with day range selection, integrated notes, holiday markers, and dark mode support.",
  keywords: ["calendar", "date picker", "range selector", "wall calendar", "notes"],
  openGraph: {
    title: "Calendar — Interactive Date Range Picker",
    description: "A stunning wall calendar with range selection, notes, and holiday markers.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,700;0,800;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
