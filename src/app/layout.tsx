import type { Metadata, Viewport } from "next";
import {
  Playfair_Display,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  Caveat,
} from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { assetPath } from "@/lib/assetPath";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://github.com/Mamidisanjay";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sanjay — Software Developer | Full Stack, AI/ML & Data Engineering",
    template: "%s | Jaya Naga Sanjay Mamidi",
  },
  description:
    "Portfolio of Jaya Naga Sanjay Mamidi (Sanjay) — Software Developer specializing in Java Spring Boot, MERN Stack, AI/ML, Computer Vision, and Databricks Data Engineering.",
  keywords: [
    "Jaya Naga Sanjay Mamidi",
    "Sanjay",
    "Software Developer",
    "Java Full Stack Developer",
    "MERN Stack Developer",
    "AI Machine Learning",
    "Data Engineering",
    "Databricks",
    "VIT-AP University",
    "Portfolio",
  ],
  authors: [
    { name: "Jaya Naga Sanjay Mamidi", url: "https://github.com/Mamidisanjay" },
  ],
  creator: "Jaya Naga Sanjay Mamidi",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Jaya Naga Sanjay Mamidi",
    title: "Sanjay — Building intelligent solutions through code.",
    description:
      "Software Developer · Java Full Stack · MERN Stack · AI/ML & Data Engineering Portfolio.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanjay — Software Developer",
    description:
      "Building intelligent solutions through code. Full Stack, AI/ML & Data Engineering Portfolio.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: assetPath("/favicon.svg"),
  },
};

export const viewport: Viewport = {
  themeColor: "#06070A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} ${caveat.variable}`}
    >
      <body className="bg-[#06070A] text-[#F7F4ED] antialiased selection:bg-[#F97316] selection:text-[#06070A]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
