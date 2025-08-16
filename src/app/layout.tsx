import type { Metadata } from "next";
import { Cinzel, Tangerine } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel-sans",
  subsets: ["latin"],
});

const tangerine = Tangerine({
  weight: '700',
  variable: "--font-tangerine-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wedding Invitation",
  description: "Shakeel Weds Saba",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${cinzel.variable} ${tangerine.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
