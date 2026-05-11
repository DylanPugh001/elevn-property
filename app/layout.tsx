import type { Metadata } from "next";
import localFont from "next/font/local";
import { DM_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const biennale = localFont({
  src: "./fonts/Biennale SemiBold.otf",
  variable: "--font-display",
});

const brFirma = localFont({
  src: "./fonts/BRFirma-Regular.otf",
  variable: "--font-body",
});

const dmMono = DM_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Elevn — Stop Losing Property Leads",
  description: "WhatsApp automation systems for South African estate agencies. Every enquiry responded to in 60 seconds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${biennale.variable} ${brFirma.variable} ${dmMono.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
