import type { Metadata } from "next";
import { Playfair_Display, Poppins, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const splineMono = Spline_Sans_Mono({
  variable: "--font-spline-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "Your Order Jet", template: "%s · Your Order Jet" },
  description:
    "Set up your restaurant's profile, location, website and cuisine on Your Order Jet.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${playfair.variable} ${splineMono.variable} antialiased`}
    >
      <body className="bg-cream font-sans text-ink">{children}</body>
    </html>
  );
}
