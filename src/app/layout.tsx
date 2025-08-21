import { Analytics } from "@vercel/analytics/react"
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

// Load Inter font for non-Apple devices
const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Hemanth Reddy - AI Portfolio",
  description: "Interactive portfolio with an AI-powered Memoji that answers questions about Hemanth Reddy, his skills, and his experience in AI, Machine Learning, and Cloud Computing",
  keywords: [
    "Hemanth Reddy", 
    "Portfolio", 
    "Data Scientist", 
    "AI Engineer", 
    "Machine Learning", 
    "Cloud Computing",
    "AWS",
    "GCP",
    "Next.js",
    "React"
  ],
  authors: [
    {
      name: "Hemanth Reddy",
      url: "https://github.com/Hemanth1101",
    },
  ],
  creator: "Hemanth Reddy",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://github.com/Hemanth1101/portfolio",
    title: "Hemanth Reddy - AI Portfolio",
    description: "Interactive portfolio with an AI-powered Memoji that answers questions about Hemanth Reddy",
    siteName: "Hemanth Reddy Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hemanth Reddy - AI Portfolio",
    description: "Interactive portfolio with an AI-powered Memoji that answers questions about Hemanth Reddy",
    creator: "@Hemanth1101",
  },
  icons: {
    icon: [
      {
        url: "/favicon.svg",
        sizes: "any",
      }
    ],
    shortcut: "/favicon.svg?v=2",
    apple: "/apple-touch-icon.svg?v=2",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <link rel="icon" href="/favicon.svg" sizes="any" />
      </head>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          inter.variable,
        )}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
        >
          <main className="flex min-h-screen flex-col">
            {children}
          </main>
          <Toaster />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}