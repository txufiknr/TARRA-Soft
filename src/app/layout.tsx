import type { Metadata, Viewport } from "next";
import { MotionProvider } from "@/components/motion/motion-provider";
import "./globals.css";
import "@/styles/motion.css";

const description =
  "TARRA Soft builds intelligent software, AI-powered products, and digital infrastructure for what comes next.";

export const metadata: Metadata = {
  title: {
    default: "TARRA Soft — Engineering What's Next",
    template: "%s — TARRA Soft",
  },
  description,
  applicationName: "TARRA Soft",
  keywords: [
    "TARRA Soft",
    "software engineering",
    "artificial intelligence",
    "AI platforms",
    "digital infrastructure",
    "technology studio",
  ],
  authors: [{ name: "TARRA Soft" }],
  creator: "TARRA Soft",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "TARRA Soft",
    title: "TARRA Soft — Engineering What's Next",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "TARRA Soft — Engineering What's Next",
    description,
  },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#07070a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
