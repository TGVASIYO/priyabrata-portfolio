import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Priyabrata Patra — AI & Software Developer",
  description:
    "Portfolio of Priyabrata Patra, an Integrated M.Tech AI student at VIT Bhopal University building intelligent systems with Machine Learning, Generative AI, and Python/FastAPI backend engineering.",
  keywords: [
    "Priyabrata Patra",
    "AI Developer",
    "Machine Learning",
    "Software Developer",
    "VIT Bhopal",
    "FastAPI",
    "PyTorch",
    "DeepShield AI",
    "AURA",
  ],
  openGraph: {
    title: "Priyabrata Patra — AI & Software Developer",
    description:
      "Building intelligent systems through Artificial Intelligence, Machine Learning, and Software Engineering.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} dark`}
    >
      <body className="min-h-screen bg-[#06080e] text-[#f1f5f9] antialiased overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
