import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Instrument_Sans, Lobster, Yatra_One } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
});

const lobster = Lobster({
  variable: "--font-lobster",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const yatra = Yatra_One({
  variable: "--font-yatra",
  weight: "400",
  subsets: ["devanagari", "latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "99 Foodies Hub | Garden restaurant in Kalanki, Kathmandu",
  description:
    "Newari khaja, momo and fast food in a string-lit garden courtyard at Khasi Bazar, Kalanki. Eat in under the lights or call for home delivery.",
};

export const viewport: Viewport = {
  themeColor: "#120b07",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${instrument.variable} ${lobster.variable} ${yatra.variable} ${caveat.variable} antialiased`}
    >
      <body className="grain min-h-full">{children}</body>
    </html>
  );
}
