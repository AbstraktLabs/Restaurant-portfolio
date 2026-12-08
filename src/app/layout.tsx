import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Lobster, Mukta, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// Cormorant Garamond for headings, Plus Jakarta Sans for body text,
// Mukta for Nepali (Devanagari) words, Lobster only inside the logo.
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const mukta = Mukta({
  variable: "--font-mukta",
  weight: ["400", "500", "700", "800"],
  subsets: ["devanagari", "latin"],
  display: "swap",
});

const lobster = Lobster({
  variable: "--font-lobster",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "99 Foodies Hub | Garden restaurant in Kalanki, Kathmandu",
  description:
    "Newari khaja, momo and fast food in a string-lit garden courtyard at Khasi Bazar, Kalanki. Eat in under the lights or call for home delivery.",
};

export const viewport: Viewport = {
  themeColor: "#1c140e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${mukta.variable} ${lobster.variable} antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
