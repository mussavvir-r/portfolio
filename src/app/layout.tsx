import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Mussavvir Ratul — UI/UX Designer & Creative Developer",
  description:
    "Portfolio of Mussavvir Ratul — a passionate UI/UX Designer crafting beautiful, user-centric digital experiences. Explore design work, case studies, and creative projects.",
  keywords: ["UI/UX Designer", "Mussavvir Ratul", "Product Design", "Figma", "User Experience"],
  openGraph: {
    title: "Mussavvir Ratul — UI/UX Designer",
    description: "Crafting beautiful, user-centric digital experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-primary text-primary">
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
