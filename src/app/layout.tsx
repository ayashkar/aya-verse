import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "AYA VERSE — Aya Shipli · AR / Game / Software",
  description:
    "AYA VERSE — an immersive interactive 3D experience showcasing Aya Shipli as an AR Developer, Game Developer, and Software Engineer.",
  openGraph: {
    title: "AYA VERSE — Interactive 3D Developer Experience",
    description:
      "Explore Aya Shipli's professional journey through a futuristic floating island of districts.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0D1B2A",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
