import React from "react";
import type { Metadata } from 'next';
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SiteThemeProvider } from "@/lib/theme-context";
import CursorLeaves from "@/components/CursorLeaves";
import Fireflies from "@/components/Fireflies";
import AntiCopy from "@/components/AntiCopy";
import './globals.css';

const instrumentSans = Instrument_Sans({ 
  subsets: ["latin"],
  variable: '--font-instrument'
});

const instrumentSerif = Instrument_Serif({ 
  subsets: ["latin"],
  weight: "400",
  variable: '--font-instrument-serif'
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-jetbrains'
});

export const metadata: Metadata = {
  title: 'Dr. Frances Gaik, Psy.D • Clinical Psychologist & Author',
  description: 'Author of Managing Depression with Qigong and Dialogues from Beyond. Research, clinical psychotherapy, and complementary somatic healing.',
  icons: {
    icon: '/icon.png',
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="sakura">
      <body className={`${instrumentSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} font-sans antialiased bg-black text-white`}>
        <SiteThemeProvider>
          <AntiCopy />
          <CursorLeaves />
          <Fireflies count={18} />
          {children}
        </SiteThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
