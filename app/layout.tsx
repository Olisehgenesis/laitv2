import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppKitProvider } from "@/lib/providers/appkit-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lait",
  description: "Lait App with Celo and Base support",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{
      '--s': '95px',
      '--c1': '#ebebeb',
      '--c2': '#dad6ca',
      '--_l': '#0000 34%,var(--c1) 0 41%,#0000 0 59%,var(--c1) 0 66%,#0000 0',
      background: `
        linear-gradient(-45deg,var(--_l)),
        linear-gradient( 45deg,var(--_l)) var(--c2)
      `,
      backgroundSize: 'var(--s) var(--s)'
    } as React.CSSProperties}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-transparent`}
      >
        <AppKitProvider>
          {children}
        </AppKitProvider>
      </body>
    </html>
  );
}
