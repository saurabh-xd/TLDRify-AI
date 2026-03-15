import type { Metadata } from "next";
import { Geist, Geist_Mono, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import { ThemeProvider } from "next-themes";
import Footer from "@/components/layout/Footer";
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";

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
  metadataBase: new URL("https://tldrify.saurabhx.me"),

  title: "TLDRify",
  description: "Fix grammar or summarize text in seconds.",
  openGraph: {
    title: "TLDRify",
    description: "Fix grammar or summarize text in seconds.",
    url: "https://tldrify.saurabhx.me",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background no-scrollbar`}
      >

 <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
        <BackgroundRippleEffect interactive={false} rows={12} cols={32} cellSize={60} />
         <div className="relative z-10 flex flex-col min-h-screen">
           <Navbar/>
           <div className="flex-grow">
             {children}
           </div>
           <Footer/>
         </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
