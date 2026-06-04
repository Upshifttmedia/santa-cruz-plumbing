import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Santa Cruz Plumbing | Scotts Valley's Most Trusted Plumber",
  description:
    "Fast response, licensed techs, available 24/7 for emergencies. Serving Scotts Valley, Santa Cruz, Capitola, Aptos & surrounding areas. Call (831) 318-2960.",
  keywords:
    "plumber, plumbing, Scotts Valley, Santa Cruz, emergency plumbing, drain cleaning, water heater",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <body className="bg-[#0A0A0A] text-white font-sans antialiased">
        {children}
        {/* GHL Chat Widget */}
        <script
          src="https://beta.leadconnectorhq.com/loader.js"
          data-resources-url="https://beta.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id="6a1e828d7645b2ba9a6ef2d2"
          async
        />
      </body>
    </html>
  );
}
