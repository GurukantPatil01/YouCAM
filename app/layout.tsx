import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MirrorFit — See what suits you. Before you buy it.",
  description: "AI-powered personal fashion stylist combining YouCam Skin AI, YouCam Apparel Virtual Try-On, and personalized style intelligence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F4EE] text-[#0F0F0F] font-sans selection:bg-[#0F0F0F] selection:text-[#F7F4EE]">
        {children}
      </body>
    </html>
  );
}
