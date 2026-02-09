import type { Metadata } from "next";
import { Geist, Geist_Mono, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import { ThemeProvider } from "next-themes";
import Footer from "@/components/layout/Footer";

const jetbrainsMono = JetBrains_Mono({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://saurabh-garkoti.vercel.app"),

  title: "TLDRify",
  description: "Fix grammar or summarize text in seconds.",
  openGraph: {
    title: "TLDRify",
    description: "Fix grammar or summarize text in seconds.",
    url: "https://saurabh-garkoti.vercel.app/",
    siteName: "TLDRify ",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "TLDRify",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "TLDRify",
    description: "Fix grammar or summarize text in seconds.",
    images: ["/avatar.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jetbrainsMono.variable}  suppressHydrationWarning >
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background h-[100vdh]`}
      >

 <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
<Navbar/>


        {children}
        <Footer/>
        </ThemeProvider>
      </body>
    </html>
  );
}
